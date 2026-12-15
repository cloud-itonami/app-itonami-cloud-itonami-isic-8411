import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchCitizenNotification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    caseIntakeId: {
      displayName: 'CaseIntakeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    channel: {
      displayName: 'Channel';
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
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    delivered: {
      displayName: 'Delivered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    notificationCode: {
      displayName: 'NotificationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sentTimestamp: {
      displayName: 'SentTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Sends a formal notification to the citizen regarding a case decision, selecting the appropriate channel and language.
   */
  export interface Params {
    readonly caseIntakeId: ActionParam.PrimitiveType<'string'>;

    readonly channel?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId: ActionParam.PrimitiveType<'string'>;

    readonly delivered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly notificationCode: ActionParam.PrimitiveType<'string'>;

    readonly sentTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sends a formal notification to the citizen regarding a case decision, selecting the appropriate channel and language.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchCitizenNotification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchCitizenNotification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sends a formal notification to the citizen regarding a case decision, selecting the appropriate channel and language.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} caseIntakeId
 * @param {ActionParam.PrimitiveType<"string">} [channel]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionId
 * @param {ActionParam.PrimitiveType<"boolean">} [delivered]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} notificationCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [sentTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchCitizenNotification extends ActionDefinition<dispatchCitizenNotification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchCitizenNotification';
    description: 'Sends a formal notification to the citizen regarding a case decision, selecting the appropriate channel and language.';
    displayName: 'Dispatch Citizen Notification';
    modifiedEntities: {
      CitizenNotification: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchCitizenNotification.ParamsDefinition;
    rid: 'ri.action.dispatch-citizen-notification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-citizen-notification';

    signatures: dispatchCitizenNotification.Signatures;
  };
  apiName: 'dispatchCitizenNotification';
  type: 'action';
  unsanitizedApiName: 'dispatch-citizen-notification';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchCitizenNotification: dispatchCitizenNotification = {
  apiName: 'dispatchCitizenNotification',
  type: 'action',
  unsanitizedApiName: 'dispatch-citizen-notification',
  osdkMetadata: $osdkMetadata,
};
