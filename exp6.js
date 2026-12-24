const express = require('express');
const { buildSchema } = require('graphql');
const { graphqlHTTP } = require('express-graphql');

const app = express();

const schema = buildSchema(`
    type Query {
        hello: String
        student: String
    }
`);

const root = {
    hello: () => "Hello GraphQL!",
    student: () => "Priyanshi - CSE"
};

app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

app.listen(4000, () => {
    console.log("GraphQL Server running on port 4000");
});