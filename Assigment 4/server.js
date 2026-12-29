
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const {
    buildSchema,
    GraphQLError
} = require('graphql');

const app = express();
const PORT = 4000;

// Sample Train Data
let trains = [
    {
        id: '1',
        trainNumber: '12001',
        name: 'Shatabdi Express',
        source: 'Delhi',
        destination: 'Lucknow',
        availableSeats: 5
    },
    {
        id: '2',
        trainNumber: '12002',
        name: 'Rajdhani Express',
        source: 'Delhi',
        destination: 'Mumbai',
        availableSeats: 3
    }
];

// Passenger Data
let passengers = [];

// Booking Data
let bookings = [];

// Generate PNR
let pnrCounter = 1000;

// GraphQL Schema
const schema = buildSchema(`

    enum SeatClass {
        SLEEPER
        AC_3
        AC_2
    }

    type Train {
        id: ID!
        trainNumber: String!
        name: String!
        source: String!
        destination: String!
        availableSeats: Int!
    }

    type Passenger {
        id: ID!
        name: String!
        age: Int!
        bookings: [Booking!]!
    }

    type Booking {
        pnr: String!
        train: Train!
        passenger: Passenger!
        seatClass: SeatClass!
        status: String!
    }

    input BookingInput {
        trainId: ID!
        passengerName: String!
        age: Int!
        seatClass: SeatClass!
    }

    type Query {
        searchTrains(source: String!, destination: String!): [Train!]!
        bookingByPNR(pnr: String!): Booking
    }

    type Mutation {
        bookTicket(input: BookingInput!): Booking!
        cancelTicket(pnr: String!): Booking!
    }
`);

// Helper function to find nested passenger bookings
function getPassengerBookings(passengerId) {
    return bookings.filter(
        booking => booking.passenger.id === passengerId
    );
}

// GraphQL Resolvers
const root = {

    // Search Trains
    searchTrains: ({ source, destination }) => {
        return trains.filter(
            train =>
                train.source.toLowerCase() === source.toLowerCase() &&
                train.destination.toLowerCase() === destination.toLowerCase()
        );
    },

    // Search Booking using PNR
    bookingByPNR: ({ pnr }) => {
        return bookings.find(booking => booking.pnr === pnr) || null;
    },

    // Book Ticket
    bookTicket: ({ input }) => {

        const train = trains.find(
            t => t.id === input.trainId
        );

        if (!train) {
            throw new GraphQLError('Train not found!');
        }

        if (train.availableSeats <= 0) {
            throw new GraphQLError('No seats available!');
        }

        if (input.age <= 0) {
            throw new GraphQLError('Invalid passenger age!');
        }

        // Deduct Available Seat
        train.availableSeats--;

        // Create Passenger
        const passenger = {
            id: String(passengers.length + 1),
            name: input.passengerName,
            age: input.age
        };

        passengers.push(passenger);

        // Generate PNR
        const pnr = String(++pnrCounter);

        // Create Booking
        const booking = {
            pnr: pnr,
            train: train,
            passenger: passenger,
            seatClass: input.seatClass,
            status: 'CONFIRMED'
        };

        bookings.push(booking);

        return booking;
    },

    // Cancel Ticket
    cancelTicket: ({ pnr }) => {

        const booking = bookings.find(
            b => b.pnr === pnr
        );

        if (!booking) {
            throw new GraphQLError('Booking not found!');
        }

        if (booking.status === 'CANCELLED') {
            throw new GraphQLError('Ticket already cancelled!');
        }

        // Restore Available Seat
        booking.train.availableSeats++;

        // Update Booking Status
        booking.status = 'CANCELLED';

        return booking;
    }
};

// Express GraphQL Server
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/graphql`);
});
