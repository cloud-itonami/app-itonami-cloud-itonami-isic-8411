import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renderCaseDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    caseIntakeId: {
      displayName: 'CaseIntakeId';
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
    decisionCode: {
      displayName: 'DecisionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionTimestamp: {
      displayName: 'DecisionTimestamp';
      multiplicity: false;
      nullable: true;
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
    governorCheckPassed: {
      displayName: 'GovernorCheckPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    outcome: {
      displayName: 'Outcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reasoningSummary: {
      displayName: 'ReasoningSummary';
      multiplicity: false;
      nullable: true;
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
   * Produces a formal administrative decision on a case, validating against the public administration governor and recording the outcome and reasoning.
   */
  export interface Params {
    readonly caseIntakeId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionCode: ActionParam.PrimitiveType<'string'>;

    readonly decisionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorCheckPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly outcome: ActionParam.PrimitiveType<'string'>;

    readonly reasoningSummary?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produces a formal administrative decision on a case, validating against the public administration governor and recording the outcome and reasoning.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renderCaseDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renderCaseDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produces a formal administrative decision on a case, validating against the public administration governor and recording the outcome and reasoning.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} caseIntakeId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [decisionTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorCheckPassed]
 * @param {ActionParam.PrimitiveType<"string">} outcome
 * @param {ActionParam.PrimitiveType<"string">} [reasoningSummary]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renderCaseDecision extends ActionDefinition<renderCaseDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renderCaseDecision';
    description: 'Produces a formal administrative decision on a case, validating against the public administration governor and recording the outcome and reasoning.';
    displayName: 'Render Case Decision';
    modifiedEntities: {
      CaseDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: renderCaseDecision.ParamsDefinition;
    rid: 'ri.action.render-case-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'render-case-decision';

    signatures: renderCaseDecision.Signatures;
  };
  apiName: 'renderCaseDecision';
  type: 'action';
  unsanitizedApiName: 'render-case-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const renderCaseDecision: renderCaseDecision = {
  apiName: 'renderCaseDecision',
  type: 'action',
  unsanitizedApiName: 'render-case-decision',
  osdkMetadata: $osdkMetadata,
};
