import { PrismaClient, ApplicationStatus, ComplaintStatus, ComplaintPriority, NotificationType } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding GOVT TRACK database...');

  // 1. Roles
  const citizenRole = await prisma.role.upsert({
    where: { name: 'CITIZEN' },
    update: {},
    create: {
      name: 'CITIZEN',
      description: 'Standard citizen user',
      permissions: ['read:own', 'write:own'],
    },
  });

  const adminRole = await prisma.role.upsert({
    where: { name: 'ADMIN' },
    update: {},
    create: {
      name: 'ADMIN',
      description: 'Platform administrator',
      permissions: ['read:all', 'write:all', 'manage:users', 'manage:schemes', 'manage:jobs', 'manage:complaints', 'manage:applications'],
    },
  });

  // 2. Departments
  const departmentsData = [
    {
      name: 'Ministry of Electronics & IT (MeitY)',
      code: 'MEITY',
      ministry: 'Ministry of Electronics and Information Technology',
      description: 'Digital India initiatives, Aadhaar, DigiLocker, and e-Governance services.',
      contactEmail: 'support@meity-demo.govtrack.in',
      contactPhone: '1800-11-0001',
    },
    {
      name: 'Ministry of Agriculture & Farmers Welfare',
      code: 'AGRI',
      ministry: 'Ministry of Agriculture',
      description: 'Farmer welfare schemes, crop insurance, and agricultural subsidies.',
      contactEmail: 'kisan@agri-demo.govtrack.in',
      contactPhone: '1800-180-1551',
    },
    {
      name: 'Ministry of Health & Family Welfare',
      code: 'MOHFW',
      ministry: 'Ministry of Health',
      description: 'Public health insurance, Ayushman Bharat, and hospital services.',
      contactEmail: 'health@mohfw-demo.govtrack.in',
      contactPhone: '14555',
    },
    {
      name: 'Ministry of Education',
      code: 'MOE',
      ministry: 'Ministry of Education',
      description: 'National scholarships, higher education grants, and skill development.',
      contactEmail: 'scholarships@moe-demo.govtrack.in',
      contactPhone: '0120-6619540',
    },
    {
      name: 'Ministry of Road Transport & Highways',
      code: 'MORTH',
      ministry: 'Ministry of Road Transport',
      description: 'Driving licenses, vehicle registration (Parivahan), and highway services.',
      contactEmail: 'parivahan@morth-demo.govtrack.in',
      contactPhone: '0120-2459168',
    },
    {
      name: 'Department of Revenue & Municipal Services',
      code: 'REV',
      ministry: 'State Revenue & Municipal Administration',
      description: 'Income, caste, domicile certificates, birth/death registration, and property tax.',
      contactEmail: 'revenue@rev-demo.govtrack.in',
      contactPhone: '1800-11-2233',
    },
  ];

  const departments: Record<string, any> = {};
  for (const dept of departmentsData) {
    const created = await prisma.department.upsert({
      where: { code: dept.code },
      update: {},
      create: dept,
    });
    departments[dept.code] = created;
  }

  // 3. Users
  const adminPassword = await bcrypt.hash('Admin@123', 12);
  const citizenPassword = await bcrypt.hash('Citizen@123', 12);

  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@govtrack.in' },
    update: {},
    create: {
      fullName: 'Rajesh Kumar (Admin)',
      email: 'admin@govtrack.in',
      phone: '9876543210',
      passwordHash: adminPassword,
      state: 'Delhi',
      district: 'New Delhi',
      isActive: true,
      isEmailVerified: true,
      roleId: adminRole.id,
    },
  });

  const citizenUser = await prisma.user.upsert({
    where: { email: 'citizen@govtrack.in' },
    update: {},
    create: {
      fullName: 'Aarav Sharma',
      email: 'citizen@govtrack.in',
      phone: '9876501234',
      passwordHash: citizenPassword,
      state: 'Maharashtra',
      district: 'Pune',
      address: '42, Shivajinagar, Pune',
      pincode: '411005',
      gender: 'Male',
      isActive: true,
      isEmailVerified: true,
      roleId: citizenRole.id,
    },
  });

  // 4. Scheme Categories
  const categoriesData = [
    { name: 'Agriculture & Farmers', slug: 'agriculture', icon: 'Sprout' },
    { name: 'Healthcare & Insurance', slug: 'healthcare', icon: 'HeartPulse' },
    { name: 'Education & Scholarships', slug: 'education', icon: 'GraduationCap' },
    { name: 'Housing & Urban', slug: 'housing', icon: 'Home' },
    { name: 'Women & Child Welfare', slug: 'women-child', icon: 'Users' },
    { name: 'Employment & MSME', slug: 'employment-msme', icon: 'Briefcase' },
  ];

  const categories: Record<string, any> = {};
  for (const cat of categoriesData) {
    const created = await prisma.schemeCategory.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
    categories[cat.slug] = created;
  }

  // 5. Government Schemes (Demo Data)
  const schemesData = [
    {
      title: 'PM-KISAN Samman Nidhi (Demo)',
      slug: 'pm-kisan-samman-nidhi',
      summary: 'Direct income support of ₹6,000 per year to eligible landholding farmer families.',
      description: 'Under PM-KISAN, financial benefit of ₹6,000 per year is transferred in three equal four-monthly installments of ₹2,000 directly into the bank accounts of farmer families across India.',
      benefits: '₹6,000 per annum in 3 installments via Direct Benefit Transfer (DBT).',
      eligibility: 'All landholding farmer families having cultivable landholding in their names.',
      requiredDocuments: ['Aadhaar Card', 'Landholding Papers (7/12 Extract)', 'Bank Passbook', 'Mobile Number'],
      applicationMode: 'Online (PM-KISAN Portal) / CSC Center',
      state: 'All India',
      isCentral: true,
      categoryId: categories['agriculture'].id,
      departmentId: departments['AGRI'].id,
    },
    {
      title: 'Ayushman Bharat PM-JAY (Demo)',
      slug: 'ayushman-bharat-pmjay',
      summary: 'Health coverage of ₹5 lakh per family per year for secondary and tertiary care hospitalization.',
      description: 'Pradhan Mantri Jan Arogya Yojana (PM-JAY) is the world’s largest health assurance scheme providing cashless access to health care services at empanelled public and private hospitals.',
      benefits: 'Up to ₹5,00,000 per family per year for cashless hospitalization.',
      eligibility: 'Economically weaker families listed in SECC 2011 database or holding eligible ration cards.',
      requiredDocuments: ['Aadhaar Card', 'Ration Card', 'PM-JAY Family ID'],
      applicationMode: 'Online / Empanelled Hospital / CSC',
      state: 'All India',
      isCentral: true,
      categoryId: categories['healthcare'].id,
      departmentId: departments['MOHFW'].id,
    },
    {
      title: 'National Scholarship Portal (NSP) Post-Matric (Demo)',
      slug: 'nsp-post-matric-scholarship',
      summary: 'Financial assistance for students from minority, SC, ST, and OBC communities pursuing higher education.',
      description: 'Provides tuition fee reimbursement and maintenance allowance to meritorious students from economically weaker sections.',
      benefits: 'Tuition fee waiver + ₹3,000 to ₹12,000 annual maintenance allowance.',
      eligibility: 'Indian nationals studying in Class 11 to PhD with family income below ₹2.5 Lakh/year.',
      requiredDocuments: ['Aadhaar Card', 'Income Certificate', 'Caste Certificate', 'Previous Marksheet', 'Bonafide Certificate'],
      applicationMode: 'Online (NSP Portal)',
      state: 'All India',
      isCentral: true,
      categoryId: categories['education'].id,
      departmentId: departments['MOE'].id,
    },
    {
      title: 'PM Awas Yojana - Urban (PMAY-U) (Demo)',
      slug: 'pm-awas-yojana-urban',
      summary: 'Interest subsidy and financial assistance for affordable housing in urban areas.',
      description: 'Aims to provide pucca houses with basic amenities to all eligible urban poor families through Credit Linked Subsidy Scheme (CLSS).',
      benefits: 'Interest subsidy up to 6.5% on home loans or direct grant up to ₹2.5 Lakh.',
      eligibility: 'EWS/LIG/MIG urban households not owning a pucca house anywhere in India.',
      requiredDocuments: ['Aadhaar Card', 'Income Proof', 'Bank Statement', 'Affidavit of No Pucca House'],
      applicationMode: 'Online / Urban Local Body',
      state: 'All India',
      isCentral: true,
      categoryId: categories['housing'].id,
      departmentId: departments['REV'].id,
    },
    {
      title: 'PM MUDRA Yojana (PMMY) (Demo)',
      slug: 'pm-mudra-yojana',
      summary: 'Collateral-free micro-credit loans up to ₹10 lakh for non-corporate, non-farm small/micro enterprises.',
      description: 'Supports small businesses, artisans, shopkeepers, and entrepreneurs under Shishu (up to ₹50k), Kishore (₹50k–₹5L), and Tarun (₹5L–₹10L) categories.',
      benefits: 'Collateral-free business loans from ₹50,000 up to ₹10,00,000.',
      eligibility: 'Any Indian citizen with a viable business plan for non-farm income generating activity.',
      requiredDocuments: ['Aadhaar Card', 'PAN Card', 'Business Plan / Quotation', 'Address Proof'],
      applicationMode: 'Online (JanSamarth) / Bank Branch',
      state: 'All India',
      isCentral: true,
      categoryId: categories['employment-msme'].id,
      departmentId: departments['MEITY'].id,
    },
  ];

  const schemes: any[] = [];
  for (const s of schemesData) {
    const created = await prisma.governmentScheme.upsert({
      where: { slug: s.slug },
      update: {},
      create: s,
    });
    schemes.push(created);
  }

  // 6. Government Jobs (Demo Data)
  const jobsData = [
    {
      title: 'SSC Combined Graduate Level (CGL) Examination 2026 (Demo)',
      slug: 'ssc-cgl-2026',
      organization: 'Staff Selection Commission (SSC)',
      advtNumber: 'F.No. HQ-PPI03/2026',
      category: 'SSC',
      qualification: 'Bachelor’s Degree from a recognized University',
      vacancies: 7500,
      salaryRange: '₹44,900 – ₹1,42,400 (Level 7)',
      ageLimit: '18 – 32 Years',
      location: 'All India',
      description: 'Recruitment for Group B and Group C posts in various Ministries/Departments of Government of India.',
      applicationFee: '₹100 (Exempted for Women/SC/ST/PwBD)',
      lastDate: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000),
      examDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
    },
    {
      title: 'UPSC Civil Services Examination (IAS/IPS/IFS) 2026 (Demo)',
      slug: 'upsc-cse-2026',
      organization: 'Union Public Service Commission (UPSC)',
      advtNumber: 'Exam Notice No. 05/2026-CSP',
      category: 'UPSC',
      qualification: 'Graduate in any discipline',
      vacancies: 1056,
      salaryRange: '₹56,100 – ₹2,50,000 (Level 10+)',
      ageLimit: '21 – 32 Years',
      location: 'All India',
      description: 'National competitive examination for recruitment to various Civil Services of the Government of India.',
      applicationFee: '₹100 (Exempted for Female/SC/ST/PwBD)',
      lastDate: new Date(Date.now() + 18 * 24 * 60 * 60 * 1000),
      examDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
    },
    {
      title: 'IBPS Probationary Officer (PO) Recruitment 2026 (Demo)',
      slug: 'ibps-po-2026',
      organization: 'Institute of Banking Personnel Selection',
      advtNumber: 'CRP PO/MT-XV',
      category: 'Banking',
      qualification: 'Graduation in any discipline',
      vacancies: 4200,
      salaryRange: '₹48,480 – ₹85,920',
      ageLimit: '20 – 30 Years',
      location: 'All India',
      description: 'Common Recruitment Process for Probationary Officers / Management Trainees in Participating Public Sector Banks.',
      applicationFee: '₹850 (₹175 for SC/ST/PwBD)',
      lastDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
      examDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
    },
    {
      title: 'RRB NTPC Graduate & Undergraduate Posts (Demo)',
      slug: 'rrb-ntpc-2026',
      organization: 'Railway Recruitment Boards (RRB)',
      advtNumber: 'CEN 04/2026',
      category: 'Railways',
      qualification: '12th Pass / Graduate depending on post',
      vacancies: 11558,
      salaryRange: '₹19,900 – ₹35,400',
      ageLimit: '18 – 33 Years',
      location: 'All India Zones',
      description: 'Recruitment for Non-Technical Popular Categories (Station Master, Goods Train Manager, Clerk, etc.).',
      applicationFee: '₹500 (₹250 for SC/ST/Female/EBC)',
      lastDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    },
  ];

  for (const job of jobsData) {
    await prisma.governmentJob.upsert({
      where: { slug: job.slug },
      update: {},
      create: job,
    });
  }

  // 7. Government Services Directory (Demo Data)
  const servicesData = [
    {
      name: 'Income Certificate Issuance',
      slug: 'income-certificate',
      category: 'Certificates',
      description: 'Official state-issued certificate verifying annual family income for scholarships and welfare schemes.',
      requiredDocuments: ['Aadhaar Card', 'Salary Slip / Form 16', 'Ration Card', 'Self-Declaration'],
      processingTime: '7–15 Working Days',
      fee: '₹20 – ₹50',
      departmentId: departments['REV'].id,
    },
    {
      name: 'Driving License Renewal & Application',
      slug: 'driving-license-service',
      category: 'Transport',
      description: 'Apply for Learner License, Permanent Driving License, or renew existing license via Parivahan.',
      requiredDocuments: ['Aadhaar Card', 'Address Proof', 'Medical Certificate (Form 1A)', 'Passport Photos'],
      processingTime: '14–30 Days',
      fee: '₹200 – ₹500',
      departmentId: departments['MORTH'].id,
    },
    {
      name: 'Aadhaar Address Update',
      slug: 'aadhaar-address-update',
      category: 'Identity',
      description: 'Update residential address in Aadhaar database using valid Proof of Address.',
      requiredDocuments: ['Valid Proof of Address (Passport / Bank Passbook / Utility Bill)'],
      processingTime: '5–10 Working Days',
      fee: '₹50',
      departmentId: departments['MEITY'].id,
    },
    {
      name: 'Domicile / Residence Certificate',
      slug: 'domicile-certificate',
      category: 'Certificates',
      description: 'Certificate proving continuous residence in a state for education and state government jobs.',
      requiredDocuments: ['Aadhaar Card', 'Birth Certificate / School Leaving', 'Electricity Bill / Ration Card'],
      processingTime: '10–15 Working Days',
      fee: '₹30',
      departmentId: departments['REV'].id,
    },
  ];

  const services: any[] = [];
  for (const svc of servicesData) {
    const created = await prisma.governmentService.upsert({
      where: { slug: svc.slug },
      update: {},
      create: svc,
    });
    services.push(created);
  }

  // 8. Sample Applications
  const app1 = await prisma.application.upsert({
    where: { trackingNumber: 'GT-APP-2026-0001' },
    update: {},
    create: {
      trackingNumber: 'GT-APP-2026-0001',
      title: 'Income Certificate Application — Pune Tehsil',
      applicantName: citizenUser.fullName,
      applicantPhone: citizenUser.phone,
      referenceNumber: 'MH-REV-99812',
      notes: 'Applied for Post-Matric scholarship requirement.',
      status: ApplicationStatus.UNDER_VERIFICATION,
      userId: citizenUser.id,
      departmentId: departments['REV'].id,
      serviceId: services[0].id,
      statusHistory: {
        create: [
          {
            status: ApplicationStatus.SUBMITTED,
            description: 'Application submitted online with Aadhaar and salary declaration.',
            updatedBy: citizenUser.fullName,
          },
          {
            status: ApplicationStatus.UNDER_VERIFICATION,
            description: 'Assigned to Tehsildar office for document verification.',
            updatedBy: adminUser.fullName,
          },
        ],
      },
    },
  });

  await prisma.application.upsert({
    where: { trackingNumber: 'GT-APP-2026-0002' },
    update: {},
    create: {
      trackingNumber: 'GT-APP-2026-0002',
      title: 'PM-KISAN Benefit Registration',
      applicantName: citizenUser.fullName,
      applicantPhone: citizenUser.phone,
      status: ApplicationStatus.APPROVED,
      userId: citizenUser.id,
      departmentId: departments['AGRI'].id,
      schemeId: schemes[0].id,
      statusHistory: {
        create: [
          {
            status: ApplicationStatus.SUBMITTED,
            description: 'Initial registration submitted.',
            updatedBy: citizenUser.fullName,
          },
          {
            status: ApplicationStatus.PROCESSING,
            description: 'Land records verified with state revenue portal.',
            updatedBy: adminUser.fullName,
          },
          {
            status: ApplicationStatus.APPROVED,
            description: 'Approved for next DBT installment cycle.',
            updatedBy: adminUser.fullName,
          },
        ],
      },
    },
  });

  // 9. Sample Complaint
  await prisma.complaint.upsert({
    where: { trackingId: 'GT-CMP-2026-1001' },
    update: {},
    create: {
      trackingId: 'GT-CMP-2026-1001',
      subject: 'Delay in Income Certificate Verification',
      description: 'Application MH-REV-99812 has been pending verification for over 10 working days.',
      category: 'Service Delay',
      location: 'Pune, Maharashtra',
      priority: ComplaintPriority.HIGH,
      status: ComplaintStatus.IN_PROGRESS,
      userId: citizenUser.id,
      departmentId: departments['REV'].id,
      statusHistory: {
        create: [
          {
            status: ComplaintStatus.SUBMITTED,
            description: 'Grievance registered by citizen.',
            updatedBy: citizenUser.fullName,
          },
          {
            status: ComplaintStatus.IN_PROGRESS,
            description: 'Escalated to District Revenue Officer for expedited review.',
            updatedBy: adminUser.fullName,
          },
        ],
      },
    },
  });

  // 10. Notifications & Announcements
  await prisma.notification.createMany({
    data: [
      {
        userId: citizenUser.id,
        title: 'Application Status Updated',
        message: `Your application ${app1.trackingNumber} is now Under Verification.`,
        type: NotificationType.APPLICATION_UPDATE,
        link: `/applications/${app1.id}`,
      },
      {
        userId: citizenUser.id,
        title: 'Welcome to GOVT TRACK',
        message: 'Track your government applications, schemes, jobs, and grievances in one place.',
        type: NotificationType.SYSTEM,
        link: '/dashboard',
      },
    ],
  });

  await prisma.announcement.create({
    data: {
      title: 'GOVT TRACK Demo Platform Notice',
      content: 'This platform demonstrates unified tracking for Indian government schemes, jobs, and services using realistic demo data.',
      category: 'Platform Notice',
      isPinned: true,
      createdBy: adminUser.fullName,
    },
  });

  await prisma.auditLog.create({
    data: {
      userId: adminUser.id,
      action: 'DATABASE_SEEDED',
      entityType: 'System',
      details: { message: 'Initial demo data seeded successfully' },
    },
  });

  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
