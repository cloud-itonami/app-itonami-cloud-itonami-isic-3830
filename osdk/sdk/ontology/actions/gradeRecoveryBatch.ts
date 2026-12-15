import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace gradeRecoveryBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gradeLevel: {
      displayName: 'GradeLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gradingId: {
      displayName: 'GradingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gradingTimestamp: {
      displayName: 'GradingTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    inspectorId: {
      displayName: 'InspectorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    netWeightKg: {
      displayName: 'NetWeightKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a grading record for a recovery batch after inspection, assigning a quality grade and recording net weight.
   */
  export interface Params {
    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly gradeLevel: ActionParam.PrimitiveType<'string'>;

    readonly gradingId: ActionParam.PrimitiveType<'string'>;

    readonly gradingTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly inspectorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly netWeightKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a grading record for a recovery batch after inspection, assigning a quality grade and recording net weight.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: gradeRecoveryBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<gradeRecoveryBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a grading record for a recovery batch after inspection, assigning a quality grade and recording net weight.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} gradeLevel
 * @param {ActionParam.PrimitiveType<"string">} gradingId
 * @param {ActionParam.PrimitiveType<"timestamp">} gradingTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [inspectorId]
 * @param {ActionParam.PrimitiveType<"double">} [netWeightKg]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface gradeRecoveryBatch extends ActionDefinition<gradeRecoveryBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'gradeRecoveryBatch';
    description: 'Creates a grading record for a recovery batch after inspection, assigning a quality grade and recording net weight.';
    displayName: 'Grade Recovery Batch';
    modifiedEntities: {
      GradingRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: gradeRecoveryBatch.ParamsDefinition;
    rid: 'ri.action.grade-recovery-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'grade-recovery-batch';

    signatures: gradeRecoveryBatch.Signatures;
  };
  apiName: 'gradeRecoveryBatch';
  type: 'action';
  unsanitizedApiName: 'grade-recovery-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const gradeRecoveryBatch: gradeRecoveryBatch = {
  apiName: 'gradeRecoveryBatch',
  type: 'action',
  unsanitizedApiName: 'grade-recovery-batch',
  osdkMetadata: $osdkMetadata,
};
