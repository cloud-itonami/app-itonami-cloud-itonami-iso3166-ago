import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyNifStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    filingCategory: {
      displayName: 'FilingCategory';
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
    isFlagship: {
      displayName: 'IsFlagship';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nifStatus: {
      displayName: 'NifStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    retrievedAt: {
      displayName: 'RetrievedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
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
   * Re-verify the NIF (tax identification number) status for a statute filing against the official Angolan tax authority source, updating the nifStatus and complianceScore properties.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filingCategory: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFlagship?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly iso3166Code: ActionParam.PrimitiveType<'string'>;

    readonly nifStatus: ActionParam.PrimitiveType<'string'>;

    readonly retrievedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-verify the NIF (tax identification number) status for a statute filing against the official Angolan tax authority source, updating the nifStatus and complianceScore properties.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyNifStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyNifStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-verify the NIF (tax identification number) status for a statute filing against the official Angolan tax authority source, updating the nifStatus and complianceScore properties.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} filingCategory
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFlagship]
 * @param {ActionParam.PrimitiveType<"string">} iso3166Code
 * @param {ActionParam.PrimitiveType<"string">} nifStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [retrievedAt]
 * @param {ActionParam.PrimitiveType<"string">} [sourceUrl]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyNifStatus extends ActionDefinition<verifyNifStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyNifStatus';
    description: 'Re-verify the NIF (tax identification number) status for a statute filing against the official Angolan tax authority source, updating the nifStatus and complianceScore properties.';
    displayName: 'Verify NIF Status';
    modifiedEntities: {
      StatuteFiling: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyNifStatus.ParamsDefinition;
    rid: 'ri.action.verify-nif-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-nif-status';

    signatures: verifyNifStatus.Signatures;
  };
  apiName: 'verifyNifStatus';
  type: 'action';
  unsanitizedApiName: 'verify-nif-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyNifStatus: verifyNifStatus = {
  apiName: 'verifyNifStatus',
  type: 'action',
  unsanitizedApiName: 'verify-nif-status',
  osdkMetadata: $osdkMetadata,
};
