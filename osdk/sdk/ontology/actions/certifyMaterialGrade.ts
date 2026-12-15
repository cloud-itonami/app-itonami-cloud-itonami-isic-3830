import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace certifyMaterialGrade {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    certificationId: {
      displayName: 'CertificationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    certificationTimestamp: {
      displayName: 'CertificationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    certifiedGrade: {
      displayName: 'CertifiedGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    certifyingAuthorityId: {
      displayName: 'CertifyingAuthorityId';
      multiplicity: false;
      nullable: true;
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
    isValid: {
      displayName: 'IsValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Issues a material-grade certification for a processed batch, attesting it meets downstream reuse standards.
   */
  export interface Params {
    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly certificationId: ActionParam.PrimitiveType<'string'>;

    readonly certificationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly certifiedGrade: ActionParam.PrimitiveType<'string'>;

    readonly certifyingAuthorityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues a material-grade certification for a processed batch, attesting it meets downstream reuse standards.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: certifyMaterialGrade.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<certifyMaterialGrade.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues a material-grade certification for a processed batch, attesting it meets downstream reuse standards.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"string">} certificationId
 * @param {ActionParam.PrimitiveType<"timestamp">} certificationTimestamp
 * @param {ActionParam.PrimitiveType<"string">} certifiedGrade
 * @param {ActionParam.PrimitiveType<"string">} [certifyingAuthorityId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isValid]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface certifyMaterialGrade extends ActionDefinition<certifyMaterialGrade.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'certifyMaterialGrade';
    description: 'Issues a material-grade certification for a processed batch, attesting it meets downstream reuse standards.';
    displayName: 'Certify Material Grade';
    modifiedEntities: {
      MaterialGradeCertification: {
        created: true;
        modified: false;
      };
    };
    parameters: certifyMaterialGrade.ParamsDefinition;
    rid: 'ri.action.certify-material-grade';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'certify-material-grade';

    signatures: certifyMaterialGrade.Signatures;
  };
  apiName: 'certifyMaterialGrade';
  type: 'action';
  unsanitizedApiName: 'certify-material-grade';
  osdkMetadata: typeof $osdkMetadata;
}

export const certifyMaterialGrade: certifyMaterialGrade = {
  apiName: 'certifyMaterialGrade',
  type: 'action',
  unsanitizedApiName: 'certify-material-grade',
  osdkMetadata: $osdkMetadata,
};
