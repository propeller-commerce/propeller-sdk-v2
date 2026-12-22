import { GuidedSellingConversation } from '../type/GuidedSellingConversation';
import { GuidedSellingConversationResponse } from '../type/GuidedSellingConversationResponse';
import { GuidedSellingConversationSearchInput } from '../type/GuidedSellingConversationSearchInput';
import { GuidedSellingFlow } from '../type/GuidedSellingFlow';
import { GuidedSellingFlowCreateInput } from '../type/GuidedSellingFlowCreateInput';
import { GuidedSellingFlowResponse } from '../type/GuidedSellingFlowResponse';
import { GuidedSellingFlowSearchInput } from '../type/GuidedSellingFlowSearchInput';
import { GuidedSellingFlowStats } from '../type/GuidedSellingFlowStats';
import { GuidedSellingFlowVersion } from '../type/GuidedSellingFlowVersion';
import { GuidedSellingFlowVersionResponse } from '../type/GuidedSellingFlowVersionResponse';
import { GuidedSellingOutcomeInput } from '../type/GuidedSellingOutcomeInput';
import { GuidedSellingStepInput } from '../type/GuidedSellingStepInput';
import { GuidedSellingStepResult } from '../type/GuidedSellingStepResult';
import { GraphQLClient } from '../client/GraphQLClient';
import { runOperation } from './runOperation';
import { document as guidedSellingStepDoc } from '../generated/operations/guidedSellingStep';
import { document as guidedSellingOutcomeReportDoc } from '../generated/operations/guidedSellingOutcomeReport';
import { document as guidedSellingFlowDoc } from '../generated/operations/guidedSellingFlow';
import { document as guidedSellingFlowsDoc } from '../generated/operations/guidedSellingFlows';
import { document as guidedSellingFlowCreateDoc } from '../generated/operations/guidedSellingFlowCreate';
import { document as guidedSellingFlowUpdateDoc } from '../generated/operations/guidedSellingFlowUpdate';
import { document as guidedSellingFlowDeleteDoc } from '../generated/operations/guidedSellingFlowDelete';
import { document as guidedSellingFlowStatsDoc } from '../generated/operations/guidedSellingFlowStats';
import { document as guidedSellingFlowVersionsDoc } from '../generated/operations/guidedSellingFlowVersions';
import { document as guidedSellingFlowVersionCreateDoc } from '../generated/operations/guidedSellingFlowVersionCreate';
import { document as guidedSellingFlowVersionPublishDoc } from '../generated/operations/guidedSellingFlowVersionPublish';
import { document as guidedSellingConversationDoc } from '../generated/operations/guidedSellingConversation';
import { document as guidedSellingConversationsDoc } from '../generated/operations/guidedSellingConversations';
import { document as guidedSellingConversationDeleteDoc } from '../generated/operations/guidedSellingConversationDelete';
import type { GuidedSellingConversationVariables, GuidedSellingFlowStatsVariables, GuidedSellingFlowUpdateVariables, GuidedSellingFlowVersionCreateVariables, GuidedSellingFlowVersionPublishVariables, GuidedSellingFlowVersionsVariables } from '../generated/operationVariables';
/**
 * Service for guided selling. Guided selling is in beta in the API and can still change.
 */
export function guidedSellingService(client: GraphQLClient) {
  return {
    /**
     * Runs one step of a guided selling conversation. Without answers it returns the opening question;
     * with the answers so far it returns the next question or the advice. Only a question has a `questionId`.
     * @param input Flow, conversation and answers so far
     */
    async runStep(input: GuidedSellingStepInput): Promise<GuidedSellingStepResult> {
      const result = await runOperation<{ guidedSellingStep: GuidedSellingStepResult }>(client, guidedSellingStepDoc, 'guidedSellingStep', { input });
      return result.data.guidedSellingStep;
    },
    /**
     * Reports what the shopper did with the advice, such as adding a product to the cart.
     * @param input Outcome input data
     */
    async reportOutcome(input: GuidedSellingOutcomeInput): Promise<boolean> {
      const result = await runOperation<{ guidedSellingOutcomeReport: boolean }>(client, guidedSellingOutcomeReportDoc, 'guidedSellingOutcomeReport', { input });
      return result.data.guidedSellingOutcomeReport;
    },
    /**
     * Fetches one guided selling flow.
     * @param id Flow id
     */
    async getFlow(id: string): Promise<GuidedSellingFlow> {
      const result = await runOperation<{ guidedSellingFlow: GuidedSellingFlow }>(client, guidedSellingFlowDoc, 'guidedSellingFlow', { id });
      return result.data.guidedSellingFlow;
    },
    /**
     * Lists guided selling flows, a page at a time.
     * @param input Search input
     */
    async getFlows(input?: GuidedSellingFlowSearchInput): Promise<GuidedSellingFlowResponse> {
      const result = await runOperation<{ guidedSellingFlows: GuidedSellingFlowResponse }>(client, guidedSellingFlowsDoc, 'guidedSellingFlows', { input });
      return result.data.guidedSellingFlows;
    },
    /**
     * Creates a guided selling flow.
     * @param input Flow input data
     */
    async createFlow(input: GuidedSellingFlowCreateInput): Promise<GuidedSellingFlow> {
      const result = await runOperation<{ guidedSellingFlowCreate: GuidedSellingFlow }>(client, guidedSellingFlowCreateDoc, 'guidedSellingFlowCreate', { input });
      return result.data.guidedSellingFlowCreate;
    },
    /**
     * Updates a guided selling flow.
     * @param variables Variables of the `guidedSellingFlowUpdate` operation
     */
    async updateFlow(variables: GuidedSellingFlowUpdateVariables): Promise<GuidedSellingFlow> {
      const result = await runOperation<{ guidedSellingFlowUpdate: GuidedSellingFlow }>(client, guidedSellingFlowUpdateDoc, 'guidedSellingFlowUpdate', variables);
      return result.data.guidedSellingFlowUpdate;
    },
    /**
     * Deletes a guided selling flow.
     * @param id Flow id
     */
    async deleteFlow(id: string): Promise<boolean> {
      const result = await runOperation<{ guidedSellingFlowDelete: boolean }>(client, guidedSellingFlowDeleteDoc, 'guidedSellingFlowDelete', { id });
      return result.data.guidedSellingFlowDelete;
    },
    /**
     * Fetches the conversation and conversion figures of a flow.
     * @param variables Variables of the `guidedSellingFlowStats` operation
     */
    async getFlowStats(variables: GuidedSellingFlowStatsVariables): Promise<GuidedSellingFlowStats> {
      const result = await runOperation<{ guidedSellingFlowStats: GuidedSellingFlowStats }>(client, guidedSellingFlowStatsDoc, 'guidedSellingFlowStats', variables);
      return result.data.guidedSellingFlowStats;
    },
    /**
     * Lists the versions of a flow with their content, a page at a time.
     * @param variables Variables of the `guidedSellingFlowVersions` operation
     */
    async getFlowVersions(variables: GuidedSellingFlowVersionsVariables): Promise<GuidedSellingFlowVersionResponse> {
      const result = await runOperation<{ guidedSellingFlowVersions: GuidedSellingFlowVersionResponse }>(client, guidedSellingFlowVersionsDoc, 'guidedSellingFlowVersions', variables);
      return result.data.guidedSellingFlowVersions;
    },
    /**
     * Creates a new version of a flow. It is live only after `publishFlowVersion`.
     * @param variables Variables of the `guidedSellingFlowVersionCreate` operation
     */
    async createFlowVersion(variables: GuidedSellingFlowVersionCreateVariables): Promise<GuidedSellingFlowVersion> {
      const result = await runOperation<{ guidedSellingFlowVersionCreate: GuidedSellingFlowVersion }>(client, guidedSellingFlowVersionCreateDoc, 'guidedSellingFlowVersionCreate', variables);
      return result.data.guidedSellingFlowVersionCreate;
    },
    /**
     * Publishes a version of a flow.
     * @param variables Variables of the `guidedSellingFlowVersionPublish` operation
     */
    async publishFlowVersion(variables: GuidedSellingFlowVersionPublishVariables): Promise<GuidedSellingFlowVersion> {
      const result = await runOperation<{ guidedSellingFlowVersionPublish: GuidedSellingFlowVersion }>(client, guidedSellingFlowVersionPublishDoc, 'guidedSellingFlowVersionPublish', variables);
      return result.data.guidedSellingFlowVersionPublish;
    },
    /**
     * Fetches one conversation with its turns, a page of turns at a time (`turnsInput`).
     * @param variables Variables of the `guidedSellingConversation` operation
     */
    async getConversation(variables: GuidedSellingConversationVariables): Promise<GuidedSellingConversation> {
      const result = await runOperation<{ guidedSellingConversation: GuidedSellingConversation }>(client, guidedSellingConversationDoc, 'guidedSellingConversation', variables);
      return result.data.guidedSellingConversation;
    },
    /**
     * Lists conversations without their turns, a page at a time.
     * @param input Search input
     */
    async getConversations(input?: GuidedSellingConversationSearchInput): Promise<GuidedSellingConversationResponse> {
      const result = await runOperation<{ guidedSellingConversations: GuidedSellingConversationResponse }>(client, guidedSellingConversationsDoc, 'guidedSellingConversations', { input });
      return result.data.guidedSellingConversations;
    },
    /**
     * Deletes a conversation.
     * @param id Conversation id
     */
    async deleteConversation(id: string): Promise<boolean> {
      const result = await runOperation<{ guidedSellingConversationDelete: boolean }>(client, guidedSellingConversationDeleteDoc, 'guidedSellingConversationDelete', { id });
      return result.data.guidedSellingConversationDelete;
    },
  };
}

/**
 * Backwards-compatible class form. New code should call `guidedSellingService(client)`.
 */
export class GuidedSellingService {
  private readonly _svc: ReturnType<typeof guidedSellingService>;
  constructor(client: GraphQLClient) { this._svc = guidedSellingService(client); }
  /**
   * Runs one step of a guided selling conversation. Without answers it returns the opening question;
   * with the answers so far it returns the next question or the advice. Only a question has a `questionId`.
   * @param input Flow, conversation and answers so far
   */
  runStep(input: GuidedSellingStepInput): Promise<GuidedSellingStepResult> { return this._svc.runStep(input); }
  /**
   * Reports what the shopper did with the advice, such as adding a product to the cart.
   * @param input Outcome input data
   */
  reportOutcome(input: GuidedSellingOutcomeInput): Promise<boolean> { return this._svc.reportOutcome(input); }
  /**
   * Fetches one guided selling flow.
   * @param id Flow id
   */
  getFlow(id: string): Promise<GuidedSellingFlow> { return this._svc.getFlow(id); }
  /**
   * Lists guided selling flows, a page at a time.
   * @param input Search input
   */
  getFlows(input?: GuidedSellingFlowSearchInput): Promise<GuidedSellingFlowResponse> { return this._svc.getFlows(input); }
  /**
   * Creates a guided selling flow.
   * @param input Flow input data
   */
  createFlow(input: GuidedSellingFlowCreateInput): Promise<GuidedSellingFlow> { return this._svc.createFlow(input); }
  /**
   * Updates a guided selling flow.
   * @param variables Variables of the `guidedSellingFlowUpdate` operation
   */
  updateFlow(variables: GuidedSellingFlowUpdateVariables): Promise<GuidedSellingFlow> { return this._svc.updateFlow(variables); }
  /**
   * Deletes a guided selling flow.
   * @param id Flow id
   */
  deleteFlow(id: string): Promise<boolean> { return this._svc.deleteFlow(id); }
  /**
   * Fetches the conversation and conversion figures of a flow.
   * @param variables Variables of the `guidedSellingFlowStats` operation
   */
  getFlowStats(variables: GuidedSellingFlowStatsVariables): Promise<GuidedSellingFlowStats> { return this._svc.getFlowStats(variables); }
  /**
   * Lists the versions of a flow with their content, a page at a time.
   * @param variables Variables of the `guidedSellingFlowVersions` operation
   */
  getFlowVersions(variables: GuidedSellingFlowVersionsVariables): Promise<GuidedSellingFlowVersionResponse> { return this._svc.getFlowVersions(variables); }
  /**
   * Creates a new version of a flow. It is live only after `publishFlowVersion`.
   * @param variables Variables of the `guidedSellingFlowVersionCreate` operation
   */
  createFlowVersion(variables: GuidedSellingFlowVersionCreateVariables): Promise<GuidedSellingFlowVersion> { return this._svc.createFlowVersion(variables); }
  /**
   * Publishes a version of a flow.
   * @param variables Variables of the `guidedSellingFlowVersionPublish` operation
   */
  publishFlowVersion(variables: GuidedSellingFlowVersionPublishVariables): Promise<GuidedSellingFlowVersion> { return this._svc.publishFlowVersion(variables); }
  /**
   * Fetches one conversation with its turns, a page of turns at a time (`turnsInput`).
   * @param variables Variables of the `guidedSellingConversation` operation
   */
  getConversation(variables: GuidedSellingConversationVariables): Promise<GuidedSellingConversation> { return this._svc.getConversation(variables); }
  /**
   * Lists conversations without their turns, a page at a time.
   * @param input Search input
   */
  getConversations(input?: GuidedSellingConversationSearchInput): Promise<GuidedSellingConversationResponse> { return this._svc.getConversations(input); }
  /**
   * Deletes a conversation.
   * @param id Conversation id
   */
  deleteConversation(id: string): Promise<boolean> { return this._svc.deleteConversation(id); }
}
