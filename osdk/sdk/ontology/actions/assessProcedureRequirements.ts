import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assessProcedureRequirements {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appealWindowDays: {
      displayName: 'AppealWindowDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    assessmentCode: {
      displayName: 'AssessmentCode';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    serviceCategory: {
      displayName: 'ServiceCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    statutoryDeadlineDays: {
      displayName: 'StatutoryDeadlineDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    usesBusinessDays: {
      displayName: 'UsesBusinessDays';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Evaluates and records the applicable administrative procedures, deadlines, and appeal rights for a jurisdiction and service category.
   */
  export interface Params {
    readonly appealWindowDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly assessmentCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly serviceCategory: ActionParam.PrimitiveType<'string'>;

    readonly statutoryDeadlineDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly usesBusinessDays?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluates and records the applicable administrative procedures, deadlines, and appeal rights for a jurisdiction and service category.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assessProcedureRequirements.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assessProcedureRequirements.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluates and records the applicable administrative procedures, deadlines, and appeal rights for a jurisdiction and service category.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [appealWindowDays]
 * @param {ActionParam.PrimitiveType<"string">} assessmentCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"string">} serviceCategory
 * @param {ActionParam.PrimitiveType<"integer">} [statutoryDeadlineDays]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [usesBusinessDays]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assessProcedureRequirements extends ActionDefinition<assessProcedureRequirements.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assessProcedureRequirements';
    description: 'Evaluates and records the applicable administrative procedures, deadlines, and appeal rights for a jurisdiction and service category.';
    displayName: 'Assess Procedure Requirements';
    modifiedEntities: {
      ProcedureAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: assessProcedureRequirements.ParamsDefinition;
    rid: 'ri.action.assess-procedure-requirements';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assess-procedure-requirements';

    signatures: assessProcedureRequirements.Signatures;
  };
  apiName: 'assessProcedureRequirements';
  type: 'action';
  unsanitizedApiName: 'assess-procedure-requirements';
  osdkMetadata: typeof $osdkMetadata;
}

export const assessProcedureRequirements: assessProcedureRequirements = {
  apiName: 'assessProcedureRequirements',
  type: 'action',
  unsanitizedApiName: 'assess-procedure-requirements',
  osdkMetadata: $osdkMetadata,
};
