export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-1112" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-111-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.senioradminofficesupport" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco1112" as const;
export const ONTOLOGY_DISPLAY_NAME = "Senior Administrative Office Support" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a staff-support actor assisting a senior government administrator's office with briefing preparation, policy compliance review, inter-agency correspondence, and regulation draft summariza" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/senior-admin-office-support-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PolicyBriefing": "entityId",
  "ComplianceReview": "entityId",
  "InterAgencyCorrespondence": "entityId",
  "RegulationDraft": "entityId",
  "GovernorApproval": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "draft-policy-briefing": {
    "objectType": "PolicyBriefing",
    "primaryKey": "entityId"
  },
  "submit-compliance-review": {
    "objectType": "ComplianceReview",
    "primaryKey": "entityId"
  },
  "dispatch-interagency-correspondence": {
    "objectType": "InterAgencyCorrespondence",
    "primaryKey": "entityId"
  },
  "summarize-regulation-draft": {
    "objectType": "RegulationDraft",
    "primaryKey": "entityId"
  },
  "record-governor-approval": {
    "objectType": "GovernorApproval",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
