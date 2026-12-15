import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerRecoveryBatch {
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
    grossWeightKg: {
      displayName: 'GrossWeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isHazardous: {
      displayName: 'IsHazardous';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    materialCategory: {
      displayName: 'MaterialCategory';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceFacilityId: {
      displayName: 'SourceFacilityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Registers a new incoming batch of material for recovery processing, capturing intake weight, source, and hazard status.
   */
  export interface Params {
    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grossWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly intakeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly isHazardous?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly materialCategory?: ActionParam.PrimitiveType<'string'> | null;

    readonly operatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceFacilityId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new incoming batch of material for recovery processing, capturing intake weight, source, and hazard status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerRecoveryBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerRecoveryBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new incoming batch of material for recovery processing, capturing intake weight, source, and hazard status.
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
 * @param {ActionParam.PrimitiveType<"double">} grossWeightKg
 * @param {ActionParam.PrimitiveType<"timestamp">} intakeTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [isHazardous]
 * @param {ActionParam.PrimitiveType<"string">} [materialCategory]
 * @param {ActionParam.PrimitiveType<"string">} [operatorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceFacilityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerRecoveryBatch extends ActionDefinition<registerRecoveryBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerRecoveryBatch';
    description: 'Registers a new incoming batch of material for recovery processing, capturing intake weight, source, and hazard status.';
    displayName: 'Register Recovery Batch';
    modifiedEntities: {
      RecoveryBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: registerRecoveryBatch.ParamsDefinition;
    rid: 'ri.action.register-recovery-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-recovery-batch';

    signatures: registerRecoveryBatch.Signatures;
  };
  apiName: 'registerRecoveryBatch';
  type: 'action';
  unsanitizedApiName: 'register-recovery-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerRecoveryBatch: registerRecoveryBatch = {
  apiName: 'registerRecoveryBatch',
  type: 'action',
  unsanitizedApiName: 'register-recovery-batch',
  osdkMetadata: $osdkMetadata,
};
