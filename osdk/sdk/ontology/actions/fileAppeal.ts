import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileAppeal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appealNumber: {
      displayName: 'AppealNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    filedTimestamp: {
      displayName: 'FiledTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    grounds: {
      displayName: 'Grounds';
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
    withinDeadline: {
      displayName: 'WithinDeadline';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Records a citizen appeal against a case decision, validating that the appeal falls within the statutory appeal window.
   */
  export interface Params {
    readonly appealNumber: ActionParam.PrimitiveType<'string'>;

    readonly caseIntakeId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grounds?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly withinDeadline?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a citizen appeal against a case decision, validating that the appeal falls within the statutory appeal window.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileAppeal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileAppeal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a citizen appeal against a case decision, validating that the appeal falls within the statutory appeal window.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} appealNumber
 * @param {ActionParam.PrimitiveType<"string">} caseIntakeId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [filedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [grounds]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [withinDeadline]
 */
export interface fileAppeal extends ActionDefinition<fileAppeal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileAppeal';
    description: 'Records a citizen appeal against a case decision, validating that the appeal falls within the statutory appeal window.';
    displayName: 'File Appeal';
    modifiedEntities: {
      AppealRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: fileAppeal.ParamsDefinition;
    rid: 'ri.action.file-appeal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-appeal';

    signatures: fileAppeal.Signatures;
  };
  apiName: 'fileAppeal';
  type: 'action';
  unsanitizedApiName: 'file-appeal';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileAppeal: fileAppeal = {
  apiName: 'fileAppeal',
  type: 'action',
  unsanitizedApiName: 'file-appeal',
  osdkMetadata: $osdkMetadata,
};
