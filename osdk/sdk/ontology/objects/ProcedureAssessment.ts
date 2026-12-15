import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { JurisdictionRegistry } from './JurisdictionRegistry.js';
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

export namespace ProcedureAssessment {
  export type PropertyKeys =
    | 'appealWindowDays'
    | 'assessmentCode'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'jurisdictionCode'
    | 'serviceCategory'
    | 'statutoryDeadlineDays'
    | 'updatedAt'
    | 'usesBusinessDays'
    | 'validationDigest';

  export interface Links {
    readonly governingJurisdiction: $SingleLinkAccessor<JurisdictionRegistry>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AppealWindowDays'
     */
    readonly appealWindowDays: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AssessmentCode'
     */
    readonly assessmentCode: $PropType['string'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'JurisdictionCode'
     */
    readonly jurisdictionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServiceCategory'
     */
    readonly serviceCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatutoryDeadlineDays'
     */
    readonly statutoryDeadlineDays: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UsesBusinessDays'
     */
    readonly usesBusinessDays: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProcedureAssessment, ProcedureAssessment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcedureAssessment.Props = keyof ProcedureAssessment.Props,
  > = $Osdk.Instance<ProcedureAssessment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcedureAssessment.Props = keyof ProcedureAssessment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProcedureAssessment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProcedureAssessment';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProcedureAssessment.ObjectSet;
    props: ProcedureAssessment.Props;
    linksType: ProcedureAssessment.Links;
    strictProps: ProcedureAssessment.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ProcedureAssessment';
    description: 'A regulatory assessment of applicable administrative procedures and appeal rights for a given jurisdiction and service category.';
    displayName: 'Administrative Procedure Assessment';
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
      governingJurisdiction: $ObjectMetadata.Link<JurisdictionRegistry, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AppealWindowDays'
       */
      appealWindowDays: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssessmentCode'
       */
      assessmentCode: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'JurisdictionCode'
       */
      jurisdictionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceCategory'
       */
      serviceCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatutoryDeadlineDays'
       */
      statutoryDeadlineDays: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UsesBusinessDays'
       */
      usesBusinessDays: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ProcedureAssessment';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProcedureAssessment = {
  type: 'object',
  apiName: 'ProcedureAssessment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProcedureAssessment',
  },
} satisfies ProcedureAssessment & { internalDoNotUseMetadata: { rid: string } } as ProcedureAssessment;
