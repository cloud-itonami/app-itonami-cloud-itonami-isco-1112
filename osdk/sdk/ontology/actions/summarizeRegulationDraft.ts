import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace summarizeRegulationDraft {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    draftVersion: {
      displayName: 'DraftVersion';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    effectiveDateProposed: {
      displayName: 'EffectiveDateProposed';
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
    isFinalized: {
      displayName: 'IsFinalized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    keyProvisions: {
      displayName: 'KeyProvisions';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    summaryText: {
      displayName: 'SummaryText';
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
   * Generates a structured summary of a regulation draft, highlighting key provisions and proposed effective dates.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly draftVersion: ActionParam.PrimitiveType<'integer'>;

    readonly effectiveDateProposed?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly keyProvisions: ActionParam.PrimitiveType<'string'>;

    readonly summaryText: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates a structured summary of a regulation draft, highlighting key provisions and proposed effective dates.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: summarizeRegulationDraft.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<summarizeRegulationDraft.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates a structured summary of a regulation draft, highlighting key provisions and proposed effective dates.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} draftVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveDateProposed]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinalized]
 * @param {ActionParam.PrimitiveType<"string">} keyProvisions
 * @param {ActionParam.PrimitiveType<"string">} summaryText
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface summarizeRegulationDraft extends ActionDefinition<summarizeRegulationDraft.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'summarizeRegulationDraft';
    description: 'Generates a structured summary of a regulation draft, highlighting key provisions and proposed effective dates.';
    displayName: 'Summarize Regulation Draft';
    modifiedEntities: {
      RegulationDraft: {
        created: true;
        modified: false;
      };
    };
    parameters: summarizeRegulationDraft.ParamsDefinition;
    rid: 'ri.action.summarize-regulation-draft';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'summarize-regulation-draft';

    signatures: summarizeRegulationDraft.Signatures;
  };
  apiName: 'summarizeRegulationDraft';
  type: 'action';
  unsanitizedApiName: 'summarize-regulation-draft';
  osdkMetadata: typeof $osdkMetadata;
}

export const summarizeRegulationDraft: summarizeRegulationDraft = {
  apiName: 'summarizeRegulationDraft',
  type: 'action',
  unsanitizedApiName: 'summarize-regulation-draft',
  osdkMetadata: $osdkMetadata,
};
