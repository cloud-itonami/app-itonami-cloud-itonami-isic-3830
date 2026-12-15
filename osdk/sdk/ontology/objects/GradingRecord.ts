import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RecoveryBatch } from './RecoveryBatch.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace GradingRecord {
  export type PropertyKeys =
    | 'batchId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'gradeLevel'
    | 'gradingId'
    | 'gradingTimestamp'
    | 'inspectorId'
    | 'netWeightKg'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly parentBatch: $SingleLinkAccessor<RecoveryBatch>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GradeLevel'
     */
    readonly gradeLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GradingId'
     */
    readonly gradingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GradingTimestamp'
     */
    readonly gradingTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InspectorId'
     */
    readonly inspectorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NetWeightKg'
     */
    readonly netWeightKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<GradingRecord, GradingRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GradingRecord.Props = keyof GradingRecord.Props,
  > = $Osdk.Instance<GradingRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GradingRecord.Props = keyof GradingRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GradingRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GradingRecord';
  primaryKeyApiName: 'gradingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GradingRecord.ObjectSet;
    props: GradingRecord.Props;
    linksType: GradingRecord.Links;
    strictProps: GradingRecord.StrictProps;
    requiredProps: 'gradingId';
    apiName: 'GradingRecord';
    description: 'Verification record documenting the quality grade assigned to a recovery batch after inspection.';
    displayName: 'Grading Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      parentBatch: $ObjectMetadata.Link<RecoveryBatch, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'gradingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GradeLevel'
       */
      gradeLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GradingId'
       */
      gradingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GradingTimestamp'
       */
      gradingTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InspectorId'
       */
      inspectorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NetWeightKg'
       */
      netWeightKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.GradingRecord';
    status: 'ACTIVE';
    titleProperty: 'gradingId';
    type: 'object';
    visibility: undefined;
  };
}

export const GradingRecord = {
  type: 'object',
  apiName: 'GradingRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'gradingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GradingRecord',
  },
} satisfies GradingRecord & { internalDoNotUseMetadata: { rid: string } } as GradingRecord;
