import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-1112 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPolicyBriefing = defineObject({
  apiName: "PolicyBriefing",
  displayName: "Policy Briefing",
  pluralDisplayName: "Policy Briefings",
  description: "A structured briefing document prepared by the support actor for the administrator's office, containing policy analysis, recommendations, and supporting evidence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    policyArea: str(),
    draftContent: str(),
    reviewStatus: str(),
    isUrgent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceReview = defineObject({
  apiName: "ComplianceReview",
  displayName: "Policy Compliance Review",
  pluralDisplayName: "Policy Compliance Reviews",
  description: "A review record assessing whether proposed administrative actions or drafts conform to applicable regulations and policy frameworks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regulationReference: str(),
    findings: str(),
    riskScore: dbl(),
    reviewerNotes: str(),
    completedAt: ts(),
    isBlocking: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInterAgencyCorrespondence = defineObject({
  apiName: "InterAgencyCorrespondence",
  displayName: "Inter-Agency Correspondence",
  pluralDisplayName: "Inter-Agency Correspondences",
  description: "A record of formal correspondence between government offices or agencies, tracked for routing, response status, and archival purposes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    originatingOffice: str(),
    targetOffice: str(),
    subjectLine: str(),
    bodyText: str(),
    sentAt: ts(),
    responseReceived: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulationDraft = defineObject({
  apiName: "RegulationDraft",
  displayName: "Regulation Draft",
  pluralDisplayName: "Regulation Drafts",
  description: "A draft regulatory document or amendment prepared for summarization and review by the administrator's office.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    draftVersion: int(),
    summaryText: str(),
    keyProvisions: str(),
    effectiveDateProposed: ts(),
    isFinalized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorApproval = defineObject({
  apiName: "GovernorApproval",
  displayName: "Governor Approval Record",
  pluralDisplayName: "Governor Approval Records",
  description: "An audit record capturing governor-level approval or rejection of an administrative action, ensuring no binding authority is exercised without proper governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionReference: str(),
    decision: str(),
    conditions: str(),
    decidedAt: ts(),
    isBinding: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit trail entry recording every action taken by the support actor, ensuring full transparency and accountability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorIdentity: str(),
    targetEntityId: str(),
    occurredAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBriefingSubjectToComplianceReview = defineLink({
  apiName: "briefingSubjectToComplianceReview",
  one: {
    object: objPolicyBriefing,
    metadata: {
      apiName: "complianceReviews",
      displayName: "complianceReviews",
      pluralDisplayName: "complianceReviews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceReview,
    metadata: {
      apiName: "briefing",
      displayName: "briefing",
      pluralDisplayName: "briefing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCorrespondenceReferencesBriefing = defineLink({
  apiName: "correspondenceReferencesBriefing",
  one: {
    object: objInterAgencyCorrespondence,
    metadata: {
      apiName: "referencedBriefings",
      displayName: "referencedBriefings",
      pluralDisplayName: "referencedBriefings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPolicyBriefing,
    metadata: {
      apiName: "correspondence",
      displayName: "correspondence",
      pluralDisplayName: "correspondence",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegulationDraftReviewedByCompliance = defineLink({
  apiName: "regulationDraftReviewedByCompliance",
  one: {
    object: objRegulationDraft,
    metadata: {
      apiName: "complianceReviews",
      displayName: "complianceReviews",
      pluralDisplayName: "complianceReviews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceReview,
    metadata: {
      apiName: "regulationDraft",
      displayName: "regulationDraft",
      pluralDisplayName: "regulationDraft",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorApprovalCoversBriefing = defineLink({
  apiName: "governorApprovalCoversBriefing",
  one: {
    object: objGovernorApproval,
    metadata: {
      apiName: "approvedBriefings",
      displayName: "approvedBriefings",
      pluralDisplayName: "approvedBriefings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPolicyBriefing,
    metadata: {
      apiName: "governorApproval",
      displayName: "governorApproval",
      pluralDisplayName: "governorApproval",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryRecordsCorrespondence = defineLink({
  apiName: "auditEntryRecordsCorrespondence",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditedCorrespondences",
      displayName: "auditedCorrespondences",
      pluralDisplayName: "auditedCorrespondences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInterAgencyCorrespondence,
    metadata: {
      apiName: "auditEntry",
      displayName: "auditEntry",
      pluralDisplayName: "auditEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDraftPolicyBriefing = defineCreateObjectAction({
  objectType: objPolicyBriefing,
  apiName: "draft-policy-briefing",
  displayName: "Draft Policy Briefing",
  description: "Creates a new policy briefing draft for review by the administrator's office. Produces a proposal only — no binding directive is issued.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    policyArea: reqStr(),
    draftContent: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitComplianceReview = defineCreateObjectAction({
  objectType: objComplianceReview,
  apiName: "submit-compliance-review",
  displayName: "Submit Compliance Review",
  description: "Initiates a compliance review against a specified regulation reference, producing findings and a risk score for human judgment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    regulationReference: reqStr(),
    findings: reqStr(),
    riskScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchInteragencyCorrespondence = defineCreateObjectAction({
  objectType: objInterAgencyCorrespondence,
  apiName: "dispatch-interagency-correspondence",
  displayName: "Dispatch Inter-Agency Correspondence",
  description: "Prepares and dispatches formal correspondence to another government office. Requires governor approval before sending.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    originatingOffice: reqStr(),
    targetOffice: reqStr(),
    subjectLine: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSummarizeRegulationDraft = defineCreateObjectAction({
  objectType: objRegulationDraft,
  apiName: "summarize-regulation-draft",
  displayName: "Summarize Regulation Draft",
  description: "Generates a structured summary of a regulation draft, highlighting key provisions and proposed effective dates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    draftVersion: reqInt(),
    summaryText: reqStr(),
    keyProvisions: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorApproval = defineCreateObjectAction({
  objectType: objGovernorApproval,
  apiName: "record-governor-approval",
  displayName: "Record Governor Approval",
  description: "Logs a governor-level approval or rejection decision against a pending administrative artifact, maintaining the governance gate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionReference: reqStr(),
    decision: reqStr(),
    conditions: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable entry to the audit ledger recording any action taken by the support actor for full traceability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorIdentity: reqStr(),
    targetEntityId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
