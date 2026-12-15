export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8411" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-841-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitypublicadministration" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8411" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Public Administration Service" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 8411: case intake, jurisdictional procedure assessment, decision, citizen notification, and appeal rights management for community-level public administration." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-public-administration-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CaseIntake": "entityId",
  "ProcedureAssessment": "entityId",
  "CaseDecision": "entityId",
  "CitizenNotification": "entityId",
  "AppealRecord": "entityId",
  "JurisdictionRegistry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-case-intake": {
    "objectType": "CaseIntake",
    "primaryKey": "entityId"
  },
  "render-case-decision": {
    "objectType": "CaseDecision",
    "primaryKey": "entityId"
  },
  "dispatch-citizen-notification": {
    "objectType": "CitizenNotification",
    "primaryKey": "entityId"
  },
  "file-appeal": {
    "objectType": "AppealRecord",
    "primaryKey": "entityId"
  },
  "update-jurisdiction-registry": {
    "objectType": "JurisdictionRegistry",
    "primaryKey": "entityId"
  },
  "assess-procedure-requirements": {
    "objectType": "ProcedureAssessment",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
