export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3830" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-383-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.materialsrecoveryisic3830" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3830" as const;
export const ONTOLOGY_DISPLAY_NAME = "Local Materials Recovery Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 3830 materials-recovery operations covering batch intake, grading verification, contamination screening, material-grade certification, and impact-report publication." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/materials-recovery-isic-3830-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RecoveryBatch": "batchId",
  "GradingRecord": "gradingId",
  "ContaminationFlag": "flagId",
  "MaterialGradeCertification": "certificationId",
  "ImpactReport": "reportId",
  "RecoveryOperator": "operatorId"
} as const;
export const ACTION_BINDINGS = {
  "register-recovery-batch": {
    "objectType": "RecoveryBatch",
    "primaryKey": "batchId"
  },
  "grade-recovery-batch": {
    "objectType": "GradingRecord",
    "primaryKey": "gradingId"
  },
  "flag-contamination": {
    "objectType": "ContaminationFlag",
    "primaryKey": "flagId"
  },
  "certify-material-grade": {
    "objectType": "MaterialGradeCertification",
    "primaryKey": "certificationId"
  },
  "publish-impact-report": {
    "objectType": "ImpactReport",
    "primaryKey": "reportId"
  },
  "activate-recovery-operator": {
    "objectType": "RecoveryOperator",
    "primaryKey": "operatorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
