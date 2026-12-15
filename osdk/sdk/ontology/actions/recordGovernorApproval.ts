import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordGovernorApproval {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionReference: {
      displayName: 'ActionReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    conditions: {
      displayName: 'Conditions';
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
    decidedAt: {
      displayName: 'DecidedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    decision: {
      displayName: 'Decision';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isBinding: {
      displayName: 'IsBinding';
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
   * Logs a governor-level approval or rejection decision against a pending administrative artifact, maintaining the governance gate.
   */
  export interface Params {
    readonly actionReference: ActionParam.PrimitiveType<'string'>;

    readonly conditions: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly decision: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBinding?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a governor-level approval or rejection decision against a pending administrative artifact, maintaining the governance gate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordGovernorApproval.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordGovernorApproval.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a governor-level approval or rejection decision against a pending administrative artifact, maintaining the governance gate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionReference
 * @param {ActionParam.PrimitiveType<"string">} conditions
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [decidedAt]
 * @param {ActionParam.PrimitiveType<"string">} decision
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBinding]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordGovernorApproval extends ActionDefinition<recordGovernorApproval.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordGovernorApproval';
    description: 'Logs a governor-level approval or rejection decision against a pending administrative artifact, maintaining the governance gate.';
    displayName: 'Record Governor Approval';
    modifiedEntities: {
      GovernorApproval: {
        created: true;
        modified: false;
      };
    };
    parameters: recordGovernorApproval.ParamsDefinition;
    rid: 'ri.action.record-governor-approval';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-governor-approval';

    signatures: recordGovernorApproval.Signatures;
  };
  apiName: 'recordGovernorApproval';
  type: 'action';
  unsanitizedApiName: 'record-governor-approval';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordGovernorApproval: recordGovernorApproval = {
  apiName: 'recordGovernorApproval',
  type: 'action',
  unsanitizedApiName: 'record-governor-approval',
  osdkMetadata: $osdkMetadata,
};
