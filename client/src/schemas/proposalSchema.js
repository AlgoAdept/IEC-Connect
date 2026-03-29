import { z } from "zod";

export const investigatorSchema = z.object({
  name: z.string().min(1, "Name is required"),
  designation: z.string().min(1, "Designation is required"),
  qualification: z.string().min(1, "Qualification is required"),
  department: z.string().min(1, "Department is required"),
  institution: z.string().min(1, "Institution is required"),
  contact: z.string().min(1, "Contact is required"),
  cvFile: z.string().optional().or(z.literal("")),
});

export const siteDetailSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "Site name required"),
  piName: z.string().min(1, "PI name required"),
  expectedParticipants: z.number().min(0, "Invalid number"),
});

export const fundingDetailSchema = z.object({
  sponsorName: z.string().min(1, "Sponsor name required"),
  amount: z.number().min(0, "Invalid amount"),
  duration: z.string().min(1, "Duration required"),
});

export const biologicalSampleSchema = z.object({
  type: z.string().min(1, "Type required"),
  storageLocation: z.string().min(1, "Location required"),
  duration: z.number().min(1, "Duration required"),
  disposalMethod: z.string().min(1, "Method required"),
});



export const sectionLocationSchema = z.object({
  location: z.string().min(1, "Location is required"),
  details: z.string().optional(),
});

export const proposalSchema = z.object({
  administrative: z.any().optional(),
  research: z.any().optional(),
  participant: z.any().optional(),
  consentData: z.any().optional(),
  declaration: z.any().optional(),

  sectionA: z.object({
    nameOfOrganization: z.string().min(1, "Name of Organization is required"),
    nameOfEthicsCommittee: z.string().min(1, "Name of Ethics Committee is required"),
    nameOfPrincipalInvestigator: z.string().min(1, "Name of Principal Investigator is required"),
    departmentDivision: z.string().min(1, "Department / Division is required"),
    dateOfSubmission: z.string().refine((val) => !isNaN(Date.parse(val)), { message: "Invalid date" }),
    typeOfResearch: z.array(z.string()).min(1, "Select at least one type of research"),
    typeOfReviewRequested: z.string().min(1, "Select type of review requested"),
    titleOfTheStudy: z.string().min(1, "Title of the Study is required"),
    acronymShortTitle: z.string().optional(),
    protocolNumber: z.string().optional(),
    versionNumber: z.string().optional(),
    piStudiesCount: z.union([z.string(), z.number()]).optional(),
    coPiStudiesCount: z.union([z.string(), z.number()]).optional(),
    durationOfStudy: z.string().min(1, "Duration of the Study is required"),
  }),
  sectionB: z.object({
    totalEstimatedBudget: z.union([z.number(), z.string()]).optional(),
    budgetAtSite: z.union([z.number(), z.string()]).optional(),
    budgetInIndia: z.union([z.number(), z.string()]).optional(),
    budgetGlobally: z.union([z.number(), z.string()]).optional(),
    sponsorDetails: z.string().optional(),
    financialSupport: z.union([z.number(), z.string()]).optional(),
    grants: z.union([z.number(), z.string()]).optional(),
    industrySponsorship: z.union([z.number(), z.string()]).optional(),
    institutionalFunding: z.union([z.number(), z.string()]).optional(),
    selfFunding: z.union([z.number(), z.string()]).optional(),
  }).optional(),
  sectionC: z.object({
    backgroundOfStudy: z.string().min(1, "Background of Study is required"),
    scientificRationale: z.string().min(1, "Scientific Rationale is required"),
    studyObjectives: z.string().min(1, "Study Objectives is required"),
    hypothesis: z.string().optional(),
    expectedOutcomes: z.string().min(1, "Expected Outcomes is required"),
    relevanceOfStudy: z.string().min(1, "Relevance of Study is required"),
  }),
  sectionD: z.object({
    studyDesign: z.string().min(1, "Study Design is required"),
    sampleSize: z.string().min(1, "Sample Size is required"),
    samplingTechnique: z.string().min(1, "Sampling Technique is required"),
    inclusionCriteria: z.string().min(1, "Inclusion Criteria is required"),
    exclusionCriteria: z.string().min(1, "Exclusion Criteria is required"),
    studyProcedures: z.string().min(1, "Study Procedures is required"),
    interventionDetails: z.string().optional(),
    dataCollectionMethods: z.string().min(1, "Data Collection Methods is required"),
    studyDuration: z.string().min(1, "Study Duration is required"),
    studyLocation: z.array(sectionLocationSchema).optional(),
  }),
  sectionE: z.object({
    riskToParticipants: z.string().min(1, "Risk to Participants is required"),
    benefitsToParticipants: z.string().min(1, "Benefits to Participants is required"),
    compensation: z.string().min(1, "Compensation is required"),
    confidentialityMeasures: z.string().min(1, "Confidentiality Measures is required"),
    dataStorage: z.string().min(1, "Data Storage is required"),
    privacyProtection: z.string().min(1, "Privacy Protection is required"),
    adverseEventManagement: z.string().min(1, "Adverse Event Management is required"),
    safetyMonitoring: z.string().min(1, "Safety Monitoring is required"),
    publicationPlans: z.string().min(1, "Publication Plans is required"),
    benefitSharing: z.string().min(1, "Benefit Sharing is required"),
    intellectualPropertyRights: z.string().min(1, "Intellectual Property Rights is required"),
  }),
  sectionF: z.object({
    coverLetter: z.string().min(1, "Cover Letter is required"),
    cvInvestigators: z.string().min(1, "CV of all Investigators is required"),
    ecFeeReceipt: z.string().optional(),
    otherAdminDocs: z.string().optional(),
    detailedProtocol: z.string().min(1, "Copy of the Detailed Protocol is required"),
    investigatorsBrochure: z.string().optional(),
    pisIcf: z.string().min(1, "Participant Information Sheet and Informed Consent Form required"),
    otherProposalDocs: z.string().optional(),
  })
});