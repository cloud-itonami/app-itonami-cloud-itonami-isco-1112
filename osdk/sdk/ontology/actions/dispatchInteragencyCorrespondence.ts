import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchInteragencyCorrespondence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bodyText: {
      displayName: 'BodyText';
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
    originatingOffice: {
      displayName: 'OriginatingOffice';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    responseReceived: {
      displayName: 'ResponseReceived';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sentAt: {
      displayName: 'SentAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    subjectLine: {
      displayName: 'SubjectLine';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetOffice: {
      displayName: 'TargetOffice';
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
   * Prepares and dispatches formal correspondence to another government office. Requires governor approval before sending.
   */
  export interface Params {
    readonly bodyText?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly originatingOffice: ActionParam.PrimitiveType<'string'>;

    readonly responseReceived?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sentAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly subjectLine: ActionParam.PrimitiveType<'string'>;

    readonly targetOffice: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Prepares and dispatches formal correspondence to another government office. Requires governor approval before sending.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchInteragencyCorrespondence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchInteragencyCorrespondence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Prepares and dispatches formal correspondence to another government office. Requires governor approval before sending.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [bodyText]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} originatingOffice
 * @param {ActionParam.PrimitiveType<"boolean">} [responseReceived]
 * @param {ActionParam.PrimitiveType<"timestamp">} [sentAt]
 * @param {ActionParam.PrimitiveType<"string">} subjectLine
 * @param {ActionParam.PrimitiveType<"string">} targetOffice
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchInteragencyCorrespondence extends ActionDefinition<dispatchInteragencyCorrespondence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchInteragencyCorrespondence';
    description: 'Prepares and dispatches formal correspondence to another government office. Requires governor approval before sending.';
    displayName: 'Dispatch Inter-Agency Correspondence';
    modifiedEntities: {
      InterAgencyCorrespondence: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchInteragencyCorrespondence.ParamsDefinition;
    rid: 'ri.action.dispatch-interagency-correspondence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-interagency-correspondence';

    signatures: dispatchInteragencyCorrespondence.Signatures;
  };
  apiName: 'dispatchInteragencyCorrespondence';
  type: 'action';
  unsanitizedApiName: 'dispatch-interagency-correspondence';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchInteragencyCorrespondence: dispatchInteragencyCorrespondence = {
  apiName: 'dispatchInteragencyCorrespondence',
  type: 'action',
  unsanitizedApiName: 'dispatch-interagency-correspondence',
  osdkMetadata: $osdkMetadata,
};
