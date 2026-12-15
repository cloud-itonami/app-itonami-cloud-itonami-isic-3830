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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-3830 under ADR-2608130100 and ADR-0093.",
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

export const objRecoveryBatch = defineObject({
  apiName: "RecoveryBatch",
  displayName: "Recovery Batch",
  pluralDisplayName: "Recovery Batchs",
  description: "A single batch of incoming material submitted for recovery processing at a local materials-recovery facility.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    intakeTimestamp: ts(),
    sourceFacilityId: str(),
    grossWeightKg: dbl(),
    materialCategory: str(),
    isHazardous: bool(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGradingRecord = defineObject({
  apiName: "GradingRecord",
  displayName: "Grading Record",
  pluralDisplayName: "Grading Records",
  description: "Verification record documenting the quality grade assigned to a recovery batch after inspection.",
  primaryKeyPropertyApiName: "gradingId",
  titlePropertyApiName: "gradingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gradingId: str(),
    batchId: str(),
    gradeLevel: str(),
    gradingTimestamp: ts(),
    inspectorId: str(),
    netWeightKg: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContaminationFlag = defineObject({
  apiName: "ContaminationFlag",
  displayName: "Contamination Flag",
  pluralDisplayName: "Contamination Flags",
  description: "Screening record identifying contaminants detected within a recovery batch during processing.",
  primaryKeyPropertyApiName: "flagId",
  titlePropertyApiName: "flagId",
  implementsInterfaces: interfaceMapping,
  properties: {
    flagId: str(),
    batchId: str(),
    contaminantType: str(),
    severityScore: int(),
    detectionTimestamp: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialGradeCertification = defineObject({
  apiName: "MaterialGradeCertification",
  displayName: "Material Grade Certification",
  pluralDisplayName: "Material Grade Certifications",
  description: "Certification document attesting that a processed batch meets the required material-grade standard for downstream reuse.",
  primaryKeyPropertyApiName: "certificationId",
  titlePropertyApiName: "certificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    certificationId: str(),
    batchId: str(),
    certifiedGrade: str(),
    certificationTimestamp: ts(),
    certifyingAuthorityId: str(),
    isValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objImpactReport = defineObject({
  apiName: "ImpactReport",
  displayName: "Impact Report",
  pluralDisplayName: "Impact Reports",
  description: "Published report quantifying the environmental and social impact of a materials-recovery operation.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    batchId: str(),
    carbonSavedTonnes: dbl(),
    resourceRecoveredKg: dbl(),
    publicationTimestamp: ts(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRecoveryOperator = defineObject({
  apiName: "RecoveryOperator",
  displayName: "Recovery Operator",
  pluralDisplayName: "Recovery Operators",
  description: "Registered operator entity responsible for running a materials-recovery facility and its processing pipeline.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    operatorName: str(),
    facilityLocation: str(),
    registrationTimestamp: ts(),
    isActive: bool(),
    throughputCapacityTonnesPerDay: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchHasGradingRecord = defineLink({
  apiName: "batchHasGradingRecord",
  one: {
    object: objRecoveryBatch,
    metadata: {
      apiName: "gradingRecords",
      displayName: "gradingRecords",
      pluralDisplayName: "gradingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGradingRecord,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchHasContaminationFlag = defineLink({
  apiName: "batchHasContaminationFlag",
  one: {
    object: objRecoveryBatch,
    metadata: {
      apiName: "contaminationFlags",
      displayName: "contaminationFlags",
      pluralDisplayName: "contaminationFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContaminationFlag,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchHasCertification = defineLink({
  apiName: "batchHasCertification",
  one: {
    object: objRecoveryBatch,
    metadata: {
      apiName: "certifications",
      displayName: "certifications",
      pluralDisplayName: "certifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialGradeCertification,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchHasImpactReport = defineLink({
  apiName: "batchHasImpactReport",
  one: {
    object: objRecoveryBatch,
    metadata: {
      apiName: "impactReports",
      displayName: "impactReports",
      pluralDisplayName: "impactReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objImpactReport,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkOperatorProcessesBatch = defineLink({
  apiName: "operatorProcessesBatch",
  one: {
    object: objRecoveryOperator,
    metadata: {
      apiName: "processedBatches",
      displayName: "processedBatches",
      pluralDisplayName: "processedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRecoveryBatch,
    metadata: {
      apiName: "processingOperator",
      displayName: "processingOperator",
      pluralDisplayName: "processingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const actionRegisterRecoveryBatch = defineCreateObjectAction({
  objectType: objRecoveryBatch,
  apiName: "register-recovery-batch",
  displayName: "Register Recovery Batch",
  description: "Registers a new incoming batch of material for recovery processing, capturing intake weight, source, and hazard status.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    intakeTimestamp: reqTs(),
    sourceFacilityId: reqStr(),
    grossWeightKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGradeRecoveryBatch = defineCreateObjectAction({
  objectType: objGradingRecord,
  apiName: "grade-recovery-batch",
  displayName: "Grade Recovery Batch",
  description: "Creates a grading record for a recovery batch after inspection, assigning a quality grade and recording net weight.",
  status: "active",
  parameterConfiguration: {
    gradingId: reqStr(),
    batchId: reqStr(),
    gradeLevel: reqStr(),
    gradingTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagContamination = defineCreateObjectAction({
  objectType: objContaminationFlag,
  apiName: "flag-contamination",
  displayName: "Flag Contamination",
  description: "Records a detected contaminant within a recovery batch with type, severity score, and resolution status.",
  status: "active",
  parameterConfiguration: {
    flagId: reqStr(),
    batchId: reqStr(),
    contaminantType: reqStr(),
    severityScore: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyMaterialGrade = defineCreateObjectAction({
  objectType: objMaterialGradeCertification,
  apiName: "certify-material-grade",
  displayName: "Certify Material Grade",
  description: "Issues a material-grade certification for a processed batch, attesting it meets downstream reuse standards.",
  status: "active",
  parameterConfiguration: {
    certificationId: reqStr(),
    batchId: reqStr(),
    certifiedGrade: reqStr(),
    certificationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishImpactReport = defineCreateObjectAction({
  objectType: objImpactReport,
  apiName: "publish-impact-report",
  displayName: "Publish Impact Report",
  description: "Generates and publishes an impact report quantifying carbon savings and resource recovery for a completed batch.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    batchId: reqStr(),
    carbonSavedTonnes: reqDbl(),
    resourceRecoveredKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateRecoveryOperator = defineCreateObjectAction({
  objectType: objRecoveryOperator,
  apiName: "activate-recovery-operator",
  displayName: "Activate Recovery Operator",
  description: "Activates a registered recovery operator, enabling them to receive and process batches at their facility.",
  status: "active",
  parameterConfiguration: {
    operatorId: reqStr(),
    operatorName: reqStr(),
    facilityLocation: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
