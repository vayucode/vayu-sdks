import { ResponseContext, RequestContext, HttpFile, HttpInfo } from '../http/http';
import { Configuration} from '../configuration'

import { AcknowledgedEvent } from '../models/AcknowledgedEvent';
import { ActionRefusedErrorResponse } from '../models/ActionRefusedErrorResponse';
import { Address } from '../models/Address';
import { AggregationMethod } from '../models/AggregationMethod';
import { AggregationOperator } from '../models/AggregationOperator';
import { BillingDate } from '../models/BillingDate';
import { BillingDateAnchor } from '../models/BillingDateAnchor';
import { BillingInterval } from '../models/BillingInterval';
import { CancelInvoiceResponse } from '../models/CancelInvoiceResponse';
import { CloudUsageResult } from '../models/CloudUsageResult';
import { Condition } from '../models/Condition';
import { ConflictErrorResponse } from '../models/ConflictErrorResponse';
import { Contact } from '../models/Contact';
import { ContractAttachmentInput } from '../models/ContractAttachmentInput';
import { ContractPhase } from '../models/ContractPhase';
import { ContractPhaseProduct } from '../models/ContractPhaseProduct';
import { ContractPhaseProductAllOfPricing } from '../models/ContractPhaseProductAllOfPricing';
import { ContractPhaseProductGroup } from '../models/ContractPhaseProductGroup';
import { ContractStatus } from '../models/ContractStatus';
import { CreateCatalogProductRequest } from '../models/CreateCatalogProductRequest';
import { CreateCatalogProductResponse } from '../models/CreateCatalogProductResponse';
import { CreateCatalogProductResponseCatalogProduct } from '../models/CreateCatalogProductResponseCatalogProduct';
import { CreateContractRequest } from '../models/CreateContractRequest';
import { CreateContractResponse } from '../models/CreateContractResponse';
import { CreateCustomFieldRequest } from '../models/CreateCustomFieldRequest';
import { CreateCustomFieldResponse } from '../models/CreateCustomFieldResponse';
import { CreateCustomFieldResponseCustomField } from '../models/CreateCustomFieldResponseCustomField';
import { CreateCustomerPortalLinkResponse } from '../models/CreateCustomerPortalLinkResponse';
import { CreateCustomerRelationRequest } from '../models/CreateCustomerRelationRequest';
import { CreateCustomerRelationResponse } from '../models/CreateCustomerRelationResponse';
import { CreateCustomerRelationResponseCustomerRelation } from '../models/CreateCustomerRelationResponseCustomerRelation';
import { CreateCustomerRequest } from '../models/CreateCustomerRequest';
import { CreateCustomerRequestCloudProviderSettings } from '../models/CreateCustomerRequestCloudProviderSettings';
import { CreateCustomerRequestShippingAddress } from '../models/CreateCustomerRequestShippingAddress';
import { CreateCustomerResponse } from '../models/CreateCustomerResponse';
import { CreateCustomerResponseCustomer } from '../models/CreateCustomerResponseCustomer';
import { CreateMeasurementRequest } from '../models/CreateMeasurementRequest';
import { CreateMeasurementRequestUsageDate } from '../models/CreateMeasurementRequestUsageDate';
import { CreateMeasurementResponse } from '../models/CreateMeasurementResponse';
import { CreateMeasurementResponseMeasurement } from '../models/CreateMeasurementResponseMeasurement';
import { CreditLedgerEntry } from '../models/CreditLedgerEntry';
import { CreditLedgerEntryType } from '../models/CreditLedgerEntryType';
import { CreditTopUpRequest } from '../models/CreditTopUpRequest';
import { CreditTopUpRequestCreditGrant } from '../models/CreditTopUpRequestCreditGrant';
import { CreditTopUpResponse } from '../models/CreditTopUpResponse';
import { Criterion } from '../models/Criterion';
import { CriterionOperator } from '../models/CriterionOperator';
import { Currency } from '../models/Currency';
import { CustomField } from '../models/CustomField';
import { CustomFieldEntities } from '../models/CustomFieldEntities';
import { CustomFieldValue } from '../models/CustomFieldValue';
import { CustomFieldValueTypes } from '../models/CustomFieldValueTypes';
import { CustomerExternalIntegration } from '../models/CustomerExternalIntegration';
import { CustomerQuantity } from '../models/CustomerQuantity';
import { CustomerRelationType } from '../models/CustomerRelationType';
import { CustomerSource } from '../models/CustomerSource';
import { CustomerStatus } from '../models/CustomerStatus';
import { DeductCreditsRequest } from '../models/DeductCreditsRequest';
import { DeleteCatalogProductResponse } from '../models/DeleteCatalogProductResponse';
import { DeleteCatalogProductResponseCatalogProduct } from '../models/DeleteCatalogProductResponseCatalogProduct';
import { DeleteContractResponse } from '../models/DeleteContractResponse';
import { DeleteContractResponseContract } from '../models/DeleteContractResponseContract';
import { DeleteCustomFieldResponse } from '../models/DeleteCustomFieldResponse';
import { DeleteCustomFieldResponseCustomField } from '../models/DeleteCustomFieldResponseCustomField';
import { DeleteCustomerResponse } from '../models/DeleteCustomerResponse';
import { DeleteCustomerResponseCustomer } from '../models/DeleteCustomerResponseCustomer';
import { DeleteEventResponse } from '../models/DeleteEventResponse';
import { DeleteEventResponseEvent } from '../models/DeleteEventResponseEvent';
import { DeleteEventsByRefsRequest } from '../models/DeleteEventsByRefsRequest';
import { DeleteEventsByRefsResponse } from '../models/DeleteEventsByRefsResponse';
import { DeleteEventsByRefsResponseEventsInner } from '../models/DeleteEventsByRefsResponseEventsInner';
import { DeleteInvoiceResponse } from '../models/DeleteInvoiceResponse';
import { DeleteInvoiceResponseInvoice } from '../models/DeleteInvoiceResponseInvoice';
import { DeleteMeasurementResponse } from '../models/DeleteMeasurementResponse';
import { DeleteMeasurementResponseMeasurement } from '../models/DeleteMeasurementResponseMeasurement';
import { DeleteMeterResponse } from '../models/DeleteMeterResponse';
import { DeleteMeterResponseMeter } from '../models/DeleteMeterResponseMeter';
import { DeletePlanResponse } from '../models/DeletePlanResponse';
import { DeletePlanResponsePlan } from '../models/DeletePlanResponsePlan';
import { Event } from '../models/Event';
import { EventsDryRunRequest } from '../models/EventsDryRunRequest';
import { EventsDryRunResponse } from '../models/EventsDryRunResponse';
import { EventsDryRunResponseObject } from '../models/EventsDryRunResponseObject';
import { EventsDryRunResponseObjectEvent } from '../models/EventsDryRunResponseObjectEvent';
import { EventsDryRunResponseObjectMeterWithValuesInner } from '../models/EventsDryRunResponseObjectMeterWithValuesInner';
import { ExternalCreditGrant } from '../models/ExternalCreditGrant';
import { ExternalCreditProduct } from '../models/ExternalCreditProduct';
import { ExternalOverageStrategy } from '../models/ExternalOverageStrategy';
import { FailedDependencyErrorResponse } from '../models/FailedDependencyErrorResponse';
import { Filter } from '../models/Filter';
import { ForbiddenErrorResponse } from '../models/ForbiddenErrorResponse';
import { GetCatalogProductByIntegrationIdResponse } from '../models/GetCatalogProductByIntegrationIdResponse';
import { GetCatalogProductByNameResponse } from '../models/GetCatalogProductByNameResponse';
import { GetCatalogProductByNameResponseCatalogProduct } from '../models/GetCatalogProductByNameResponseCatalogProduct';
import { GetCatalogProductResponse } from '../models/GetCatalogProductResponse';
import { GetContractByIntegrationIdResponse } from '../models/GetContractByIntegrationIdResponse';
import { GetContractResponse } from '../models/GetContractResponse';
import { GetContractResponseContract } from '../models/GetContractResponseContract';
import { GetContractResponseContractProductsInner } from '../models/GetContractResponseContractProductsInner';
import { GetCustomFieldResponse } from '../models/GetCustomFieldResponse';
import { GetCustomerByIntegrationIdResponse } from '../models/GetCustomerByIntegrationIdResponse';
import { GetCustomerByNameResponse } from '../models/GetCustomerByNameResponse';
import { GetCustomerByNameResponseCustomer } from '../models/GetCustomerByNameResponseCustomer';
import { GetCustomerProductsConsumptionsByAliasResponse } from '../models/GetCustomerProductsConsumptionsByAliasResponse';
import { GetCustomerProductsConsumptionsResponse } from '../models/GetCustomerProductsConsumptionsResponse';
import { GetCustomerQuantitiesResponse } from '../models/GetCustomerQuantitiesResponse';
import { GetCustomerRelationResponse } from '../models/GetCustomerRelationResponse';
import { GetCustomerResponse } from '../models/GetCustomerResponse';
import { GetEventResponse } from '../models/GetEventResponse';
import { GetEventResponseEvent } from '../models/GetEventResponseEvent';
import { GetInvoiceResponse } from '../models/GetInvoiceResponse';
import { GetInvoiceResponseInvoice } from '../models/GetInvoiceResponseInvoice';
import { GetInvoiceResponseInvoiceRevenueBreakdown } from '../models/GetInvoiceResponseInvoiceRevenueBreakdown';
import { GetMeasurementResponse } from '../models/GetMeasurementResponse';
import { GetMeterByIntegrationIdResponse } from '../models/GetMeterByIntegrationIdResponse';
import { GetMeterByNameResponse } from '../models/GetMeterByNameResponse';
import { GetMeterByNameResponseMeter } from '../models/GetMeterByNameResponseMeter';
import { GetMeterResponse } from '../models/GetMeterResponse';
import { GetMeterResponseMeter } from '../models/GetMeterResponseMeter';
import { GetPlanResponse } from '../models/GetPlanResponse';
import { GetPlanResponsePlan } from '../models/GetPlanResponsePlan';
import { GetProductConsumptionResponse } from '../models/GetProductConsumptionResponse';
import { GetProductConsumptionResponseProductConsumption } from '../models/GetProductConsumptionResponseProductConsumption';
import { GrantCreditsRequest } from '../models/GrantCreditsRequest';
import { IntegrationEntity } from '../models/IntegrationEntity';
import { IntegrationEntityTypes } from '../models/IntegrationEntityTypes';
import { IntegrationProviders } from '../models/IntegrationProviders';
import { InternalServerErrorResponse } from '../models/InternalServerErrorResponse';
import { InvalidEvent } from '../models/InvalidEvent';
import { Invoice } from '../models/Invoice';
import { InvoiceBillingStatus } from '../models/InvoiceBillingStatus';
import { InvoiceIntegration } from '../models/InvoiceIntegration';
import { InvoicePayment } from '../models/InvoicePayment';
import { InvoicePaymentStatusResponse } from '../models/InvoicePaymentStatusResponse';
import { InvoiceReviewStatus } from '../models/InvoiceReviewStatus';
import { LineItem } from '../models/LineItem';
import { LineItemRevenueBreakdown } from '../models/LineItemRevenueBreakdown';
import { LineItemServicePeriod } from '../models/LineItemServicePeriod';
import { ListCatalogProductsResponse } from '../models/ListCatalogProductsResponse';
import { ListContractsResponse } from '../models/ListContractsResponse';
import { ListCreditLedgerEntriesResponse } from '../models/ListCreditLedgerEntriesResponse';
import { ListCreditProductsResponse } from '../models/ListCreditProductsResponse';
import { ListCustomFieldsResponse } from '../models/ListCustomFieldsResponse';
import { ListCustomersResponse } from '../models/ListCustomersResponse';
import { ListInvoicesResponse } from '../models/ListInvoicesResponse';
import { ListMeasurementsResponse } from '../models/ListMeasurementsResponse';
import { ListMetersResponse } from '../models/ListMetersResponse';
import { ListPlansResponse } from '../models/ListPlansResponse';
import { LoginRequest } from '../models/LoginRequest';
import { LoginResponse } from '../models/LoginResponse';
import { Meter } from '../models/Meter';
import { NotFoundErrorResponse } from '../models/NotFoundErrorResponse';
import { NotificationEventType } from '../models/NotificationEventType';
import { PartnerSubmissionDetail } from '../models/PartnerSubmissionDetail';
import { PaymentInfo } from '../models/PaymentInfo';
import { PaymentInfoDepositTo } from '../models/PaymentInfoDepositTo';
import { PaymentTerm } from '../models/PaymentTerm';
import { Period } from '../models/Period';
import { PhaseType } from '../models/PhaseType';
import { PlanBillingData } from '../models/PlanBillingData';
import { PlanBillingDataInput } from '../models/PlanBillingDataInput';
import { PlanDuration } from '../models/PlanDuration';
import { PlanStatus } from '../models/PlanStatus';
import { ProductCloudProviderSettings } from '../models/ProductCloudProviderSettings';
import { ProductConsumption } from '../models/ProductConsumption';
import { ProductExternalIntegration } from '../models/ProductExternalIntegration';
import { ProductGroup } from '../models/ProductGroup';
import { ProductGroupCommitment } from '../models/ProductGroupCommitment';
import { ProductGroupProductsInner } from '../models/ProductGroupProductsInner';
import { ProductGroupProductsInnerCommitment } from '../models/ProductGroupProductsInnerCommitment';
import { ProductGroupProductsInnerCommitmentScheduling } from '../models/ProductGroupProductsInnerCommitmentScheduling';
import { ProductGroupProductsInnerCommitmentSchedulingDuration } from '../models/ProductGroupProductsInnerCommitmentSchedulingDuration';
import { ProductGroupProductsInnerPricing } from '../models/ProductGroupProductsInnerPricing';
import { ProductGroupProductsInnerPricingOneOf } from '../models/ProductGroupProductsInnerPricingOneOf';
import { ProductGroupProductsInnerPricingOneOf1 } from '../models/ProductGroupProductsInnerPricingOneOf1';
import { ProductGroupProductsInnerPricingOneOf1InstallmentsInner } from '../models/ProductGroupProductsInnerPricingOneOf1InstallmentsInner';
import { ProductGroupProductsInnerPricingOneOf2 } from '../models/ProductGroupProductsInnerPricingOneOf2';
import { ProductGroupProductsInnerPricingOneOf2SubscriptionCadence } from '../models/ProductGroupProductsInnerPricingOneOf2SubscriptionCadence';
import { ProductGroupProductsInnerPricingOneOf3 } from '../models/ProductGroupProductsInnerPricingOneOf3';
import { ProductGroupProductsInnerPricingOneOf3SubscriptionCadence } from '../models/ProductGroupProductsInnerPricingOneOf3SubscriptionCadence';
import { ProductGroupProductsInnerPricingOneOf3TiersInner } from '../models/ProductGroupProductsInnerPricingOneOf3TiersInner';
import { ProductGroupProductsInnerPricingOneOf4 } from '../models/ProductGroupProductsInnerPricingOneOf4';
import { ProductGroupProductsInnerPricingOneOf5 } from '../models/ProductGroupProductsInnerPricingOneOf5';
import { ProductGroupProductsInnerPricingOneOf6 } from '../models/ProductGroupProductsInnerPricingOneOf6';
import { ProductGroupProductsInnerPricingOneOfDiscount } from '../models/ProductGroupProductsInnerPricingOneOfDiscount';
import { ProductGroupProductsInnerScheduling } from '../models/ProductGroupProductsInnerScheduling';
import { ProductGroupProductsInnerSchedulingDuration } from '../models/ProductGroupProductsInnerSchedulingDuration';
import { QueryEventsResponse } from '../models/QueryEventsResponse';
import { QueryEventsResponseEventsInner } from '../models/QueryEventsResponseEventsInner';
import { RateLimitErrorResponse } from '../models/RateLimitErrorResponse';
import { RecordInvoicePaymentRequest } from '../models/RecordInvoicePaymentRequest';
import { RecordInvoicePaymentRequestDepositTo } from '../models/RecordInvoicePaymentRequestDepositTo';
import { RecordInvoicePaymentResponse } from '../models/RecordInvoicePaymentResponse';
import { RecordInvoicePaymentResponseInvoice } from '../models/RecordInvoicePaymentResponseInvoice';
import { RefreshContractCreditsRequest } from '../models/RefreshContractCreditsRequest';
import { RefreshContractCreditsRequestGrantsInner } from '../models/RefreshContractCreditsRequestGrantsInner';
import { RefreshContractCreditsResponse } from '../models/RefreshContractCreditsResponse';
import { ReissueInvoiceResponse } from '../models/ReissueInvoiceResponse';
import { ReissueInvoiceResponseInvoice } from '../models/ReissueInvoiceResponseInvoice';
import { RequestTooLongErrorResponse } from '../models/RequestTooLongErrorResponse';
import { SendEventsRequest } from '../models/SendEventsRequest';
import { SendEventsResponse } from '../models/SendEventsResponse';
import { SubmitCloudUsageRequest } from '../models/SubmitCloudUsageRequest';
import { SyncStatus } from '../models/SyncStatus';
import { TerminateContractRequest } from '../models/TerminateContractRequest';
import { TerminateContractResponse } from '../models/TerminateContractResponse';
import { UnauthorizedErrorResponse } from '../models/UnauthorizedErrorResponse';
import { UnlimitedDuration } from '../models/UnlimitedDuration';
import { UnprocessableEntityErrorResponse } from '../models/UnprocessableEntityErrorResponse';
import { UpdateCatalogProductRequest } from '../models/UpdateCatalogProductRequest';
import { UpdateCatalogProductResponse } from '../models/UpdateCatalogProductResponse';
import { UpdateCustomFieldRequest } from '../models/UpdateCustomFieldRequest';
import { UpdateCustomFieldResponse } from '../models/UpdateCustomFieldResponse';
import { UpdateCustomerRequest } from '../models/UpdateCustomerRequest';
import { UpdateCustomerResponse } from '../models/UpdateCustomerResponse';
import { UpdateInvoiceDueDateRequest } from '../models/UpdateInvoiceDueDateRequest';
import { UpdateInvoiceDueDateResponse } from '../models/UpdateInvoiceDueDateResponse';
import { UpdateInvoiceDueDateResponseInvoice } from '../models/UpdateInvoiceDueDateResponseInvoice';
import { UpdateInvoiceIssueDateRequest } from '../models/UpdateInvoiceIssueDateRequest';
import { UpdateInvoiceIssueDateResponse } from '../models/UpdateInvoiceIssueDateResponse';
import { UpdateInvoiceIssueDateResponseInvoice } from '../models/UpdateInvoiceIssueDateResponseInvoice';
import { UpdateMeterRequest } from '../models/UpdateMeterRequest';
import { UpdateMeterResponse } from '../models/UpdateMeterResponse';
import { UsageWindow } from '../models/UsageWindow';
import { V2DeleteEventResponse } from '../models/V2DeleteEventResponse';
import { V2DeleteEventsByRefsRequest } from '../models/V2DeleteEventsByRefsRequest';
import { V2DeleteEventsByRefsResponse } from '../models/V2DeleteEventsByRefsResponse';
import { V2EventsDryRunRequest } from '../models/V2EventsDryRunRequest';
import { V2EventsDryRunResponse } from '../models/V2EventsDryRunResponse';
import { V2GetEventResponse } from '../models/V2GetEventResponse';
import { V2QueryEventsAggregationRequest } from '../models/V2QueryEventsAggregationRequest';
import { V2QueryEventsAggregationRequestMetersInner } from '../models/V2QueryEventsAggregationRequestMetersInner';
import { V2QueryEventsAggregationRequestMetersInnerAggregation } from '../models/V2QueryEventsAggregationRequestMetersInnerAggregation';
import { V2QueryEventsAggregationRequestMetersInnerAggregationFieldArithmetic } from '../models/V2QueryEventsAggregationRequestMetersInnerAggregationFieldArithmetic';
import { V2QueryEventsAggregationRequestMetersInnerFiltersInner } from '../models/V2QueryEventsAggregationRequestMetersInnerFiltersInner';
import { V2QueryEventsAggregationRequestMetersInnerFiltersInnerValue } from '../models/V2QueryEventsAggregationRequestMetersInnerFiltersInnerValue';
import { V2QueryEventsAggregationRequestMetersInnerSqlFullQuery } from '../models/V2QueryEventsAggregationRequestMetersInnerSqlFullQuery';
import { V2QueryEventsAggregationRequestPeriod } from '../models/V2QueryEventsAggregationRequestPeriod';
import { V2QueryEventsAggregationResponse } from '../models/V2QueryEventsAggregationResponse';
import { V2QueryEventsAggregationResponseDataPointsInner } from '../models/V2QueryEventsAggregationResponseDataPointsInner';
import { V2QueryEventsResponse } from '../models/V2QueryEventsResponse';
import { V2SendEventsRequest } from '../models/V2SendEventsRequest';
import { V2SendEventsResponse } from '../models/V2SendEventsResponse';
import { ValidationErrorResponse } from '../models/ValidationErrorResponse';
import { ValidationErrorResponseParamsInner } from '../models/ValidationErrorResponseParamsInner';
import { WebhookSubscribeRequest } from '../models/WebhookSubscribeRequest';

import { ObservableAuthApi } from "./ObservableAPI";
import { AuthApiRequestFactory, AuthApiResponseProcessor} from "../apis/AuthApi";

export interface AuthApiLoginRequest {
    /**
     * 
     * @type LoginRequest
     * @memberof AuthApilogin
     */
    loginRequest: LoginRequest
}

export class ObjectAuthApi {
    private api: ObservableAuthApi

    public constructor(configuration: Configuration, requestFactory?: AuthApiRequestFactory, responseProcessor?: AuthApiResponseProcessor) {
        this.api = new ObservableAuthApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * This endpoint is designed to acquire a temporary access token.     Submit the auth token in the request body to obtain a new access token.     Use this new token for subsequent API calls. Token is set to expire every hour.
     * Login by obtaining a new access token
     * @param param the request object
     */
    public loginWithHttpInfo(param: AuthApiLoginRequest, options?: Configuration): Promise<HttpInfo<LoginResponse>> {
        return this.api.loginWithHttpInfo(param.loginRequest,  options).toPromise();
    }

    /**
     * This endpoint is designed to acquire a temporary access token.     Submit the auth token in the request body to obtain a new access token.     Use this new token for subsequent API calls. Token is set to expire every hour.
     * Login by obtaining a new access token
     * @param param the request object
     */
    public login(param: AuthApiLoginRequest, options?: Configuration): Promise<LoginResponse> {
        return this.api.login(param.loginRequest,  options).toPromise();
    }

}

import { ObservableCatalogProductsApi } from "./ObservableAPI";
import { CatalogProductsApiRequestFactory, CatalogProductsApiResponseProcessor} from "../apis/CatalogProductsApi";

export interface CatalogProductsApiCreateCatalogProductRequest {
    /**
     * 
     * @type CreateCatalogProductRequest
     * @memberof CatalogProductsApicreateCatalogProduct
     */
    createCatalogProductRequest: CreateCatalogProductRequest
}

export interface CatalogProductsApiDeleteCatalogProductRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof CatalogProductsApideleteCatalogProduct
     */
    catalogProductId: string
}

export interface CatalogProductsApiGetCatalogProductRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof CatalogProductsApigetCatalogProduct
     */
    catalogProductId: string
}

export interface CatalogProductsApiGetCatalogProductByIntegrationIdRequest {
    /**
     * 
     * Defaults to: undefined
     * @type IntegrationProviders
     * @memberof CatalogProductsApigetCatalogProductByIntegrationId
     */
    integrationType: IntegrationProviders
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof CatalogProductsApigetCatalogProductByIntegrationId
     */
    integrationId: string
}

export interface CatalogProductsApiGetCatalogProductByNameRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof CatalogProductsApigetCatalogProductByName
     */
    name: string
}

export interface CatalogProductsApiListCatalogProductsRequest {
    /**
     * 
     * Minimum: 1
     * Maximum: 1000
     * Defaults to: 10
     * @type number
     * @memberof CatalogProductsApilistCatalogProducts
     */
    limit?: number
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof CatalogProductsApilistCatalogProducts
     */
    cursor?: string
}

export interface CatalogProductsApiUpdateCatalogProductRequest {
    /**
     * 
     * @type UpdateCatalogProductRequest
     * @memberof CatalogProductsApiupdateCatalogProduct
     */
    updateCatalogProductRequest: UpdateCatalogProductRequest
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof CatalogProductsApiupdateCatalogProduct
     */
    catalogProductId: string
}

export class ObjectCatalogProductsApi {
    private api: ObservableCatalogProductsApi

    public constructor(configuration: Configuration, requestFactory?: CatalogProductsApiRequestFactory, responseProcessor?: CatalogProductsApiResponseProcessor) {
        this.api = new ObservableCatalogProductsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Catalog product.
     * Create Catalog product
     * @param param the request object
     */
    public createCatalogProductWithHttpInfo(param: CatalogProductsApiCreateCatalogProductRequest, options?: Configuration): Promise<HttpInfo<CreateCatalogProductResponse>> {
        return this.api.createCatalogProductWithHttpInfo(param.createCatalogProductRequest,  options).toPromise();
    }

    /**
     * Create a new Catalog product.
     * Create Catalog product
     * @param param the request object
     */
    public createCatalogProduct(param: CatalogProductsApiCreateCatalogProductRequest, options?: Configuration): Promise<CreateCatalogProductResponse> {
        return this.api.createCatalogProduct(param.createCatalogProductRequest,  options).toPromise();
    }

    /**
     * Delete a Catalog product by id.
     * Delete Catalog product
     * @param param the request object
     */
    public deleteCatalogProductWithHttpInfo(param: CatalogProductsApiDeleteCatalogProductRequest, options?: Configuration): Promise<HttpInfo<DeleteCatalogProductResponse>> {
        return this.api.deleteCatalogProductWithHttpInfo(param.catalogProductId,  options).toPromise();
    }

    /**
     * Delete a Catalog product by id.
     * Delete Catalog product
     * @param param the request object
     */
    public deleteCatalogProduct(param: CatalogProductsApiDeleteCatalogProductRequest, options?: Configuration): Promise<DeleteCatalogProductResponse> {
        return this.api.deleteCatalogProduct(param.catalogProductId,  options).toPromise();
    }

    /**
     * Get a Catalog product by id.
     * Get Catalog product
     * @param param the request object
     */
    public getCatalogProductWithHttpInfo(param: CatalogProductsApiGetCatalogProductRequest, options?: Configuration): Promise<HttpInfo<GetCatalogProductResponse>> {
        return this.api.getCatalogProductWithHttpInfo(param.catalogProductId,  options).toPromise();
    }

    /**
     * Get a Catalog product by id.
     * Get Catalog product
     * @param param the request object
     */
    public getCatalogProduct(param: CatalogProductsApiGetCatalogProductRequest, options?: Configuration): Promise<GetCatalogProductResponse> {
        return this.api.getCatalogProduct(param.catalogProductId,  options).toPromise();
    }

    /**
     * Use this endpoint to get a specific catalog product using its integration provider and identifier.
     * Get catalog product by integration id
     * @param param the request object
     */
    public getCatalogProductByIntegrationIdWithHttpInfo(param: CatalogProductsApiGetCatalogProductByIntegrationIdRequest, options?: Configuration): Promise<HttpInfo<GetCatalogProductByIntegrationIdResponse>> {
        return this.api.getCatalogProductByIntegrationIdWithHttpInfo(param.integrationType, param.integrationId,  options).toPromise();
    }

    /**
     * Use this endpoint to get a specific catalog product using its integration provider and identifier.
     * Get catalog product by integration id
     * @param param the request object
     */
    public getCatalogProductByIntegrationId(param: CatalogProductsApiGetCatalogProductByIntegrationIdRequest, options?: Configuration): Promise<GetCatalogProductByIntegrationIdResponse> {
        return this.api.getCatalogProductByIntegrationId(param.integrationType, param.integrationId,  options).toPromise();
    }

    /**
     * Use this endpoint to get a specific catalog product using its name.
     * Get catalog product by name
     * @param param the request object
     */
    public getCatalogProductByNameWithHttpInfo(param: CatalogProductsApiGetCatalogProductByNameRequest, options?: Configuration): Promise<HttpInfo<GetCatalogProductByNameResponse>> {
        return this.api.getCatalogProductByNameWithHttpInfo(param.name,  options).toPromise();
    }

    /**
     * Use this endpoint to get a specific catalog product using its name.
     * Get catalog product by name
     * @param param the request object
     */
    public getCatalogProductByName(param: CatalogProductsApiGetCatalogProductByNameRequest, options?: Configuration): Promise<GetCatalogProductByNameResponse> {
        return this.api.getCatalogProductByName(param.name,  options).toPromise();
    }

    /**
     * Get a list of Catalog products.
     * List Catalog products
     * @param param the request object
     */
    public listCatalogProductsWithHttpInfo(param: CatalogProductsApiListCatalogProductsRequest = {}, options?: Configuration): Promise<HttpInfo<ListCatalogProductsResponse>> {
        return this.api.listCatalogProductsWithHttpInfo(param.limit, param.cursor,  options).toPromise();
    }

    /**
     * Get a list of Catalog products.
     * List Catalog products
     * @param param the request object
     */
    public listCatalogProducts(param: CatalogProductsApiListCatalogProductsRequest = {}, options?: Configuration): Promise<ListCatalogProductsResponse> {
        return this.api.listCatalogProducts(param.limit, param.cursor,  options).toPromise();
    }

    /**
     * Update a Catalog product by id.
     * Update Catalog product
     * @param param the request object
     */
    public updateCatalogProductWithHttpInfo(param: CatalogProductsApiUpdateCatalogProductRequest, options?: Configuration): Promise<HttpInfo<UpdateCatalogProductResponse>> {
        return this.api.updateCatalogProductWithHttpInfo(param.updateCatalogProductRequest, param.catalogProductId,  options).toPromise();
    }

    /**
     * Update a Catalog product by id.
     * Update Catalog product
     * @param param the request object
     */
    public updateCatalogProduct(param: CatalogProductsApiUpdateCatalogProductRequest, options?: Configuration): Promise<UpdateCatalogProductResponse> {
        return this.api.updateCatalogProduct(param.updateCatalogProductRequest, param.catalogProductId,  options).toPromise();
    }

}

import { ObservableCloudUsageSubmissionApi } from "./ObservableAPI";
import { CloudUsageSubmissionApiRequestFactory, CloudUsageSubmissionApiResponseProcessor} from "../apis/CloudUsageSubmissionApi";

export interface CloudUsageSubmissionApiSubmitCloudUsageRequest {
    /**
     * 
     * @type SubmitCloudUsageRequest
     * @memberof CloudUsageSubmissionApisubmitCloudUsage
     */
    submitCloudUsageRequest: SubmitCloudUsageRequest
}

export class ObjectCloudUsageSubmissionApi {
    private api: ObservableCloudUsageSubmissionApi

    public constructor(configuration: Configuration, requestFactory?: CloudUsageSubmissionApiRequestFactory, responseProcessor?: CloudUsageSubmissionApiResponseProcessor) {
        this.api = new ObservableCloudUsageSubmissionApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Submit cloud usage data
     * Submit cloud usage
     * @param param the request object
     */
    public submitCloudUsageWithHttpInfo(param: CloudUsageSubmissionApiSubmitCloudUsageRequest, options?: Configuration): Promise<HttpInfo<any>> {
        return this.api.submitCloudUsageWithHttpInfo(param.submitCloudUsageRequest,  options).toPromise();
    }

    /**
     * Submit cloud usage data
     * Submit cloud usage
     * @param param the request object
     */
    public submitCloudUsage(param: CloudUsageSubmissionApiSubmitCloudUsageRequest, options?: Configuration): Promise<any> {
        return this.api.submitCloudUsage(param.submitCloudUsageRequest,  options).toPromise();
    }

}

import { ObservableContractsApi } from "./ObservableAPI";
import { ContractsApiRequestFactory, ContractsApiResponseProcessor} from "../apis/ContractsApi";

export interface ContractsApiCreateContractRequest {
    /**
     * 
     * @type CreateContractRequest
     * @memberof ContractsApicreateContract
     */
    createContractRequest: CreateContractRequest
}

export interface ContractsApiDeleteContractRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof ContractsApideleteContract
     */
    contractId: string
}

export interface ContractsApiGetContractRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof ContractsApigetContract
     */
    contractId: string
}

export interface ContractsApiGetContractByIntegrationIdRequest {
    /**
     * 
     * Defaults to: undefined
     * @type IntegrationProviders
     * @memberof ContractsApigetContractByIntegrationId
     */
    integrationType: IntegrationProviders
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof ContractsApigetContractByIntegrationId
     */
    integrationId: string
}

export interface ContractsApiListContractsRequest {
    /**
     * 
     * Minimum: 1
     * Maximum: 1000
     * Defaults to: 10
     * @type number
     * @memberof ContractsApilistContracts
     */
    limit?: number
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof ContractsApilistContracts
     */
    cursor?: string
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof ContractsApilistContracts
     */
    customerId?: string
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof ContractsApilistContracts
     */
    customerExternalId?: string
}

export interface ContractsApiRefreshContractCreditsRequest {
    /**
     * 
     * @type RefreshContractCreditsRequest
     * @memberof ContractsApirefreshContractCredits
     */
    refreshContractCreditsRequest: RefreshContractCreditsRequest
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof ContractsApirefreshContractCredits
     */
    contractId: string
}

export interface ContractsApiTerminateContractRequest {
    /**
     * 
     * @type TerminateContractRequest
     * @memberof ContractsApiterminateContract
     */
    terminateContractRequest: TerminateContractRequest
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof ContractsApiterminateContract
     */
    contractId: string
}

export class ObjectContractsApi {
    private api: ObservableContractsApi

    public constructor(configuration: Configuration, requestFactory?: ContractsApiRequestFactory, responseProcessor?: ContractsApiResponseProcessor) {
        this.api = new ObservableContractsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Contract.
     * Create Contract
     * @param param the request object
     */
    public createContractWithHttpInfo(param: ContractsApiCreateContractRequest, options?: Configuration): Promise<HttpInfo<CreateContractResponse>> {
        return this.api.createContractWithHttpInfo(param.createContractRequest,  options).toPromise();
    }

    /**
     * Create a new Contract.
     * Create Contract
     * @param param the request object
     */
    public createContract(param: ContractsApiCreateContractRequest, options?: Configuration): Promise<CreateContractResponse> {
        return this.api.createContract(param.createContractRequest,  options).toPromise();
    }

    /**
     * Delete a Contract by id.
     * Delete Contract
     * @param param the request object
     */
    public deleteContractWithHttpInfo(param: ContractsApiDeleteContractRequest, options?: Configuration): Promise<HttpInfo<DeleteContractResponse>> {
        return this.api.deleteContractWithHttpInfo(param.contractId,  options).toPromise();
    }

    /**
     * Delete a Contract by id.
     * Delete Contract
     * @param param the request object
     */
    public deleteContract(param: ContractsApiDeleteContractRequest, options?: Configuration): Promise<DeleteContractResponse> {
        return this.api.deleteContract(param.contractId,  options).toPromise();
    }

    /**
     * Get a Contract by id.
     * Get Contract
     * @param param the request object
     */
    public getContractWithHttpInfo(param: ContractsApiGetContractRequest, options?: Configuration): Promise<HttpInfo<GetContractResponse>> {
        return this.api.getContractWithHttpInfo(param.contractId,  options).toPromise();
    }

    /**
     * Get a Contract by id.
     * Get Contract
     * @param param the request object
     */
    public getContract(param: ContractsApiGetContractRequest, options?: Configuration): Promise<GetContractResponse> {
        return this.api.getContract(param.contractId,  options).toPromise();
    }

    /**
     * Use this endpoint to get a specific contract using its integration provider and identifier.
     * Get contract by integration id
     * @param param the request object
     */
    public getContractByIntegrationIdWithHttpInfo(param: ContractsApiGetContractByIntegrationIdRequest, options?: Configuration): Promise<HttpInfo<GetContractByIntegrationIdResponse>> {
        return this.api.getContractByIntegrationIdWithHttpInfo(param.integrationType, param.integrationId,  options).toPromise();
    }

    /**
     * Use this endpoint to get a specific contract using its integration provider and identifier.
     * Get contract by integration id
     * @param param the request object
     */
    public getContractByIntegrationId(param: ContractsApiGetContractByIntegrationIdRequest, options?: Configuration): Promise<GetContractByIntegrationIdResponse> {
        return this.api.getContractByIntegrationId(param.integrationType, param.integrationId,  options).toPromise();
    }

    /**
     * List contracts for the account. Optionally filter by customerId or customerExternalId to retrieve contracts for a specific customer (provide at most one, not both).
     * List contracts
     * @param param the request object
     */
    public listContractsWithHttpInfo(param: ContractsApiListContractsRequest = {}, options?: Configuration): Promise<HttpInfo<ListContractsResponse>> {
        return this.api.listContractsWithHttpInfo(param.limit, param.cursor, param.customerId, param.customerExternalId,  options).toPromise();
    }

    /**
     * List contracts for the account. Optionally filter by customerId or customerExternalId to retrieve contracts for a specific customer (provide at most one, not both).
     * List contracts
     * @param param the request object
     */
    public listContracts(param: ContractsApiListContractsRequest = {}, options?: Configuration): Promise<ListContractsResponse> {
        return this.api.listContracts(param.limit, param.cursor, param.customerId, param.customerExternalId,  options).toPromise();
    }

    /**
     * Use this endpoint to refresh the credit grants on a contract by creating a new contract phase     (a contract revision) that takes effect immediately.      Provide a list of credit grants to refresh in the request body — each is identified by its credit product     (credit type) id and is set to non-prorated in the new phase, optionally with a new price. Every other credit     grant on the contract is set to prorated. If the grants list is omitted, all credit grants on the contract are     refreshed (set to non-prorated).      If a supplied credit product matches more than one grant product on the contract and a newPrice is provided,     the request is rejected because the price cannot be applied unambiguously.
     * Refresh the credit grants on a contract
     * @param param the request object
     */
    public refreshContractCreditsWithHttpInfo(param: ContractsApiRefreshContractCreditsRequest, options?: Configuration): Promise<HttpInfo<RefreshContractCreditsResponse>> {
        return this.api.refreshContractCreditsWithHttpInfo(param.refreshContractCreditsRequest, param.contractId,  options).toPromise();
    }

    /**
     * Use this endpoint to refresh the credit grants on a contract by creating a new contract phase     (a contract revision) that takes effect immediately.      Provide a list of credit grants to refresh in the request body — each is identified by its credit product     (credit type) id and is set to non-prorated in the new phase, optionally with a new price. Every other credit     grant on the contract is set to prorated. If the grants list is omitted, all credit grants on the contract are     refreshed (set to non-prorated).      If a supplied credit product matches more than one grant product on the contract and a newPrice is provided,     the request is rejected because the price cannot be applied unambiguously.
     * Refresh the credit grants on a contract
     * @param param the request object
     */
    public refreshContractCredits(param: ContractsApiRefreshContractCreditsRequest, options?: Configuration): Promise<RefreshContractCreditsResponse> {
        return this.api.refreshContractCredits(param.refreshContractCreditsRequest, param.contractId,  options).toPromise();
    }

    /**
     * Use this endpoint to terminate a contract.     Provide a terminationDate in the request body to schedule the termination for a specific date,     or omit it to terminate the contract immediately.     The contract\'s end date is updated accordingly. A terminationDate that is today or later sets the     status to PendingTermination, and the contract becomes Terminated once that date passes.     A terminationDate that has already passed sets the status to Terminated straight away.
     * Terminate a contract
     * @param param the request object
     */
    public terminateContractWithHttpInfo(param: ContractsApiTerminateContractRequest, options?: Configuration): Promise<HttpInfo<TerminateContractResponse>> {
        return this.api.terminateContractWithHttpInfo(param.terminateContractRequest, param.contractId,  options).toPromise();
    }

    /**
     * Use this endpoint to terminate a contract.     Provide a terminationDate in the request body to schedule the termination for a specific date,     or omit it to terminate the contract immediately.     The contract\'s end date is updated accordingly. A terminationDate that is today or later sets the     status to PendingTermination, and the contract becomes Terminated once that date passes.     A terminationDate that has already passed sets the status to Terminated straight away.
     * Terminate a contract
     * @param param the request object
     */
    public terminateContract(param: ContractsApiTerminateContractRequest, options?: Configuration): Promise<TerminateContractResponse> {
        return this.api.terminateContract(param.terminateContractRequest, param.contractId,  options).toPromise();
    }

}

import { ObservableCreditProductsApi } from "./ObservableAPI";
import { CreditProductsApiRequestFactory, CreditProductsApiResponseProcessor} from "../apis/CreditProductsApi";

export interface CreditProductsApiListCreditProductsRequest {
}

export class ObjectCreditProductsApi {
    private api: ObservableCreditProductsApi

    public constructor(configuration: Configuration, requestFactory?: CreditProductsApiRequestFactory, responseProcessor?: CreditProductsApiResponseProcessor) {
        this.api = new ObservableCreditProductsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Retrieve the credit products defined in your account. Use a credit product ID to fund a credit pool (a product creditGrant.creditProductId) or to debit one (a usage product consumesCreditProductIds). Distinct from the credit ledger (GET /credits).
     * List credit products
     * @param param the request object
     */
    public listCreditProductsWithHttpInfo(param: CreditProductsApiListCreditProductsRequest = {}, options?: Configuration): Promise<HttpInfo<ListCreditProductsResponse>> {
        return this.api.listCreditProductsWithHttpInfo( options).toPromise();
    }

    /**
     * Retrieve the credit products defined in your account. Use a credit product ID to fund a credit pool (a product creditGrant.creditProductId) or to debit one (a usage product consumesCreditProductIds). Distinct from the credit ledger (GET /credits).
     * List credit products
     * @param param the request object
     */
    public listCreditProducts(param: CreditProductsApiListCreditProductsRequest = {}, options?: Configuration): Promise<ListCreditProductsResponse> {
        return this.api.listCreditProducts( options).toPromise();
    }

}

import { ObservableCreditsApi } from "./ObservableAPI";
import { CreditsApiRequestFactory, CreditsApiResponseProcessor} from "../apis/CreditsApi";

export interface CreditsApiCreditTopUpRequest {
    /**
     * 
     * @type CreditTopUpRequest
     * @memberof CreditsApicreditTopUp
     */
    creditTopUpRequest: CreditTopUpRequest
}

export interface CreditsApiDeductCreditsRequest {
    /**
     * 
     * @type DeductCreditsRequest
     * @memberof CreditsApideductCredits
     */
    deductCreditsRequest: DeductCreditsRequest
}

export interface CreditsApiGrantCreditsRequest {
    /**
     * 
     * @type GrantCreditsRequest
     * @memberof CreditsApigrantCredits
     */
    grantCreditsRequest: GrantCreditsRequest
}

export interface CreditsApiListCreditLedgerEntriesRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof CreditsApilistCreditLedgerEntries
     */
    customerId: string
    /**
     * 
     * Minimum: 1
     * Maximum: 1000
     * Defaults to: 10
     * @type number
     * @memberof CreditsApilistCreditLedgerEntries
     */
    limit?: number
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof CreditsApilistCreditLedgerEntries
     */
    cursor?: string
}

export class ObjectCreditsApi {
    private api: ObservableCreditsApi

    public constructor(configuration: Configuration, requestFactory?: CreditsApiRequestFactory, responseProcessor?: CreditsApiResponseProcessor) {
        this.api = new ObservableCreditsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * This endpoint creates a one-off invoice that bills a customer for a credit grant.     Submit the customer ID and the credit grant (credit product, amount, type and price) in the request     body — the same credit grant shape used when defining grants on a contract. The grant\'s price is     charged on the invoice, and the credits are granted to the customer when the invoice is approved.
     * Create a one-off invoice to top up a customer with credits
     * @param param the request object
     */
    public creditTopUpWithHttpInfo(param: CreditsApiCreditTopUpRequest, options?: Configuration): Promise<HttpInfo<CreditTopUpResponse>> {
        return this.api.creditTopUpWithHttpInfo(param.creditTopUpRequest,  options).toPromise();
    }

    /**
     * This endpoint creates a one-off invoice that bills a customer for a credit grant.     Submit the customer ID and the credit grant (credit product, amount, type and price) in the request     body — the same credit grant shape used when defining grants on a contract. The grant\'s price is     charged on the invoice, and the credits are granted to the customer when the invoice is approved.
     * Create a one-off invoice to top up a customer with credits
     * @param param the request object
     */
    public creditTopUp(param: CreditsApiCreditTopUpRequest, options?: Configuration): Promise<CreditTopUpResponse> {
        return this.api.creditTopUp(param.creditTopUpRequest,  options).toPromise();
    }

    /**
     * This endpoint is used to deduct credits from the specified customer account.      Submit the credit amount and customer ID in the request body to deduct the credits.      The deducted credits will be subtracted from the customer\'s account.
     * Deduct credits from customer credit ledger
     * @param param the request object
     */
    public deductCreditsWithHttpInfo(param: CreditsApiDeductCreditsRequest, options?: Configuration): Promise<HttpInfo<void>> {
        return this.api.deductCreditsWithHttpInfo(param.deductCreditsRequest,  options).toPromise();
    }

    /**
     * This endpoint is used to deduct credits from the specified customer account.      Submit the credit amount and customer ID in the request body to deduct the credits.      The deducted credits will be subtracted from the customer\'s account.
     * Deduct credits from customer credit ledger
     * @param param the request object
     */
    public deductCredits(param: CreditsApiDeductCreditsRequest, options?: Configuration): Promise<void> {
        return this.api.deductCredits(param.deductCreditsRequest,  options).toPromise();
    }

    /**
     * This endpoint is used to grant credits to a customer.     Submit the credit amount and customer ID in the request body to grant the credits.     The granted credits will be added to the customer\'s account.
     * Grant credits to a customer credit ledger
     * @param param the request object
     */
    public grantCreditsWithHttpInfo(param: CreditsApiGrantCreditsRequest, options?: Configuration): Promise<HttpInfo<void>> {
        return this.api.grantCreditsWithHttpInfo(param.grantCreditsRequest,  options).toPromise();
    }

    /**
     * This endpoint is used to grant credits to a customer.     Submit the credit amount and customer ID in the request body to grant the credits.     The granted credits will be added to the customer\'s account.
     * Grant credits to a customer credit ledger
     * @param param the request object
     */
    public grantCredits(param: CreditsApiGrantCreditsRequest, options?: Configuration): Promise<void> {
        return this.api.grantCredits(param.grantCreditsRequest,  options).toPromise();
    }

    /**
     * This endpoint is used to retrieve the credit ledger entries for a specific customer.
     * Retrieve credit ledger entries for customer.
     * @param param the request object
     */
    public listCreditLedgerEntriesWithHttpInfo(param: CreditsApiListCreditLedgerEntriesRequest, options?: Configuration): Promise<HttpInfo<ListCreditLedgerEntriesResponse>> {
        return this.api.listCreditLedgerEntriesWithHttpInfo(param.customerId, param.limit, param.cursor,  options).toPromise();
    }

    /**
     * This endpoint is used to retrieve the credit ledger entries for a specific customer.
     * Retrieve credit ledger entries for customer.
     * @param param the request object
     */
    public listCreditLedgerEntries(param: CreditsApiListCreditLedgerEntriesRequest, options?: Configuration): Promise<ListCreditLedgerEntriesResponse> {
        return this.api.listCreditLedgerEntries(param.customerId, param.limit, param.cursor,  options).toPromise();
    }

}

import { ObservableCustomFieldsApi } from "./ObservableAPI";
import { CustomFieldsApiRequestFactory, CustomFieldsApiResponseProcessor} from "../apis/CustomFieldsApi";

export interface CustomFieldsApiCreateCustomFieldRequest {
    /**
     * 
     * @type CreateCustomFieldRequest
     * @memberof CustomFieldsApicreateCustomField
     */
    createCustomFieldRequest: CreateCustomFieldRequest
}

export interface CustomFieldsApiDeleteCustomFieldRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof CustomFieldsApideleteCustomField
     */
    customFieldId: string
}

export interface CustomFieldsApiGetCustomFieldRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof CustomFieldsApigetCustomField
     */
    customFieldId: string
}

export interface CustomFieldsApiListCustomFieldsRequest {
    /**
     * 
     * Minimum: 1
     * Maximum: 1000
     * Defaults to: 10
     * @type number
     * @memberof CustomFieldsApilistCustomFields
     */
    limit?: number
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof CustomFieldsApilistCustomFields
     */
    cursor?: string
}

export interface CustomFieldsApiUpdateCustomFieldRequest {
    /**
     * 
     * @type UpdateCustomFieldRequest
     * @memberof CustomFieldsApiupdateCustomField
     */
    updateCustomFieldRequest: UpdateCustomFieldRequest
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof CustomFieldsApiupdateCustomField
     */
    customFieldId: string
}

export class ObjectCustomFieldsApi {
    private api: ObservableCustomFieldsApi

    public constructor(configuration: Configuration, requestFactory?: CustomFieldsApiRequestFactory, responseProcessor?: CustomFieldsApiResponseProcessor) {
        this.api = new ObservableCustomFieldsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Custom field.
     * Create Custom field
     * @param param the request object
     */
    public createCustomFieldWithHttpInfo(param: CustomFieldsApiCreateCustomFieldRequest, options?: Configuration): Promise<HttpInfo<CreateCustomFieldResponse>> {
        return this.api.createCustomFieldWithHttpInfo(param.createCustomFieldRequest,  options).toPromise();
    }

    /**
     * Create a new Custom field.
     * Create Custom field
     * @param param the request object
     */
    public createCustomField(param: CustomFieldsApiCreateCustomFieldRequest, options?: Configuration): Promise<CreateCustomFieldResponse> {
        return this.api.createCustomField(param.createCustomFieldRequest,  options).toPromise();
    }

    /**
     * Delete a Custom field by id.
     * Delete Custom field
     * @param param the request object
     */
    public deleteCustomFieldWithHttpInfo(param: CustomFieldsApiDeleteCustomFieldRequest, options?: Configuration): Promise<HttpInfo<DeleteCustomFieldResponse>> {
        return this.api.deleteCustomFieldWithHttpInfo(param.customFieldId,  options).toPromise();
    }

    /**
     * Delete a Custom field by id.
     * Delete Custom field
     * @param param the request object
     */
    public deleteCustomField(param: CustomFieldsApiDeleteCustomFieldRequest, options?: Configuration): Promise<DeleteCustomFieldResponse> {
        return this.api.deleteCustomField(param.customFieldId,  options).toPromise();
    }

    /**
     * Get a Custom field by id.
     * Get Custom field
     * @param param the request object
     */
    public getCustomFieldWithHttpInfo(param: CustomFieldsApiGetCustomFieldRequest, options?: Configuration): Promise<HttpInfo<GetCustomFieldResponse>> {
        return this.api.getCustomFieldWithHttpInfo(param.customFieldId,  options).toPromise();
    }

    /**
     * Get a Custom field by id.
     * Get Custom field
     * @param param the request object
     */
    public getCustomField(param: CustomFieldsApiGetCustomFieldRequest, options?: Configuration): Promise<GetCustomFieldResponse> {
        return this.api.getCustomField(param.customFieldId,  options).toPromise();
    }

    /**
     * Get a list of Custom fields.
     * List Custom fields
     * @param param the request object
     */
    public listCustomFieldsWithHttpInfo(param: CustomFieldsApiListCustomFieldsRequest = {}, options?: Configuration): Promise<HttpInfo<ListCustomFieldsResponse>> {
        return this.api.listCustomFieldsWithHttpInfo(param.limit, param.cursor,  options).toPromise();
    }

    /**
     * Get a list of Custom fields.
     * List Custom fields
     * @param param the request object
     */
    public listCustomFields(param: CustomFieldsApiListCustomFieldsRequest = {}, options?: Configuration): Promise<ListCustomFieldsResponse> {
        return this.api.listCustomFields(param.limit, param.cursor,  options).toPromise();
    }

    /**
     * Update a Custom field by id.
     * Update Custom field
     * @param param the request object
     */
    public updateCustomFieldWithHttpInfo(param: CustomFieldsApiUpdateCustomFieldRequest, options?: Configuration): Promise<HttpInfo<UpdateCustomFieldResponse>> {
        return this.api.updateCustomFieldWithHttpInfo(param.updateCustomFieldRequest, param.customFieldId,  options).toPromise();
    }

    /**
     * Update a Custom field by id.
     * Update Custom field
     * @param param the request object
     */
    public updateCustomField(param: CustomFieldsApiUpdateCustomFieldRequest, options?: Configuration): Promise<UpdateCustomFieldResponse> {
        return this.api.updateCustomField(param.updateCustomFieldRequest, param.customFieldId,  options).toPromise();
    }

}

import { ObservableCustomersApi } from "./ObservableAPI";
import { CustomersApiRequestFactory, CustomersApiResponseProcessor} from "../apis/CustomersApi";

export interface CustomersApiCreateCustomerRequest {
    /**
     * 
     * @type CreateCustomerRequest
     * @memberof CustomersApicreateCustomer
     */
    createCustomerRequest: CreateCustomerRequest
}

export interface CustomersApiCreateCustomerPortalLinkRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof CustomersApicreateCustomerPortalLink
     */
    customerId: string
}

export interface CustomersApiCreateCustomerRelationRequest {
    /**
     * 
     * @type CreateCustomerRelationRequest
     * @memberof CustomersApicreateCustomerRelation
     */
    createCustomerRelationRequest: CreateCustomerRelationRequest
}

export interface CustomersApiDeleteCustomerRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof CustomersApideleteCustomer
     */
    customerId: string
}

export interface CustomersApiGetCustomerRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof CustomersApigetCustomer
     */
    customerId: string
}

export interface CustomersApiGetCustomerByExternalIdRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof CustomersApigetCustomerByExternalId
     */
    externalId: string
}

export interface CustomersApiGetCustomerByIntegrationIdRequest {
    /**
     * 
     * Defaults to: undefined
     * @type IntegrationProviders
     * @memberof CustomersApigetCustomerByIntegrationId
     */
    integrationType: IntegrationProviders
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof CustomersApigetCustomerByIntegrationId
     */
    integrationId: string
}

export interface CustomersApiGetCustomerByNameRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof CustomersApigetCustomerByName
     */
    name: string
}

export interface CustomersApiGetCustomerProductsConsumptionsRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof CustomersApigetCustomerProductsConsumptions
     */
    customerId: string
}

export interface CustomersApiGetCustomerProductsConsumptionsByAliasRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof CustomersApigetCustomerProductsConsumptionsByAlias
     */
    alias: string
}

export interface CustomersApiGetCustomerQuantitiesRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof CustomersApigetCustomerQuantities
     */
    customerId: string
}

export interface CustomersApiGetCustomerRelationRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof CustomersApigetCustomerRelation
     */
    customerRelationId: string
}

export interface CustomersApiListCustomersRequest {
    /**
     * 
     * Defaults to: undefined
     * @type CustomerStatus
     * @memberof CustomersApilistCustomers
     */
    status?: CustomerStatus
    /**
     * 
     * Minimum: 1
     * Maximum: 1000
     * Defaults to: 10
     * @type number
     * @memberof CustomersApilistCustomers
     */
    limit?: number
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof CustomersApilistCustomers
     */
    cursor?: string
}

export interface CustomersApiUpdateCustomerRequest {
    /**
     * 
     * @type UpdateCustomerRequest
     * @memberof CustomersApiupdateCustomer
     */
    updateCustomerRequest: UpdateCustomerRequest
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof CustomersApiupdateCustomer
     */
    customerId: string
}

export class ObjectCustomersApi {
    private api: ObservableCustomersApi

    public constructor(configuration: Configuration, requestFactory?: CustomersApiRequestFactory, responseProcessor?: CustomersApiResponseProcessor) {
        this.api = new ObservableCustomersApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Customer.
     * Create Customer
     * @param param the request object
     */
    public createCustomerWithHttpInfo(param: CustomersApiCreateCustomerRequest, options?: Configuration): Promise<HttpInfo<CreateCustomerResponse>> {
        return this.api.createCustomerWithHttpInfo(param.createCustomerRequest,  options).toPromise();
    }

    /**
     * Create a new Customer.
     * Create Customer
     * @param param the request object
     */
    public createCustomer(param: CustomersApiCreateCustomerRequest, options?: Configuration): Promise<CreateCustomerResponse> {
        return this.api.createCustomer(param.createCustomerRequest,  options).toPromise();
    }

    /**
     * Use this endpoint to get the link to a customer\'s portal.     The link opens the customer portal without a login.     Repeated calls return the same link. A new link is returned only after the previous one was revoked.
     * Get a customer portal link
     * @param param the request object
     */
    public createCustomerPortalLinkWithHttpInfo(param: CustomersApiCreateCustomerPortalLinkRequest, options?: Configuration): Promise<HttpInfo<CreateCustomerPortalLinkResponse>> {
        return this.api.createCustomerPortalLinkWithHttpInfo(param.customerId,  options).toPromise();
    }

    /**
     * Use this endpoint to get the link to a customer\'s portal.     The link opens the customer portal without a login.     Repeated calls return the same link. A new link is returned only after the previous one was revoked.
     * Get a customer portal link
     * @param param the request object
     */
    public createCustomerPortalLink(param: CustomersApiCreateCustomerPortalLinkRequest, options?: Configuration): Promise<CreateCustomerPortalLinkResponse> {
        return this.api.createCustomerPortalLink(param.customerId,  options).toPromise();
    }

    /**
     * Create a new Customer relation.
     * Create Customer relation
     * @param param the request object
     */
    public createCustomerRelationWithHttpInfo(param: CustomersApiCreateCustomerRelationRequest, options?: Configuration): Promise<HttpInfo<CreateCustomerRelationResponse>> {
        return this.api.createCustomerRelationWithHttpInfo(param.createCustomerRelationRequest,  options).toPromise();
    }

    /**
     * Create a new Customer relation.
     * Create Customer relation
     * @param param the request object
     */
    public createCustomerRelation(param: CustomersApiCreateCustomerRelationRequest, options?: Configuration): Promise<CreateCustomerRelationResponse> {
        return this.api.createCustomerRelation(param.createCustomerRelationRequest,  options).toPromise();
    }

    /**
     * Delete a Customer by id.
     * Delete Customer
     * @param param the request object
     */
    public deleteCustomerWithHttpInfo(param: CustomersApiDeleteCustomerRequest, options?: Configuration): Promise<HttpInfo<DeleteCustomerResponse>> {
        return this.api.deleteCustomerWithHttpInfo(param.customerId,  options).toPromise();
    }

    /**
     * Delete a Customer by id.
     * Delete Customer
     * @param param the request object
     */
    public deleteCustomer(param: CustomersApiDeleteCustomerRequest, options?: Configuration): Promise<DeleteCustomerResponse> {
        return this.api.deleteCustomer(param.customerId,  options).toPromise();
    }

    /**
     * Get a Customer by id.
     * Get Customer
     * @param param the request object
     */
    public getCustomerWithHttpInfo(param: CustomersApiGetCustomerRequest, options?: Configuration): Promise<HttpInfo<GetCustomerResponse>> {
        return this.api.getCustomerWithHttpInfo(param.customerId,  options).toPromise();
    }

    /**
     * Get a Customer by id.
     * Get Customer
     * @param param the request object
     */
    public getCustomer(param: CustomersApiGetCustomerRequest, options?: Configuration): Promise<GetCustomerResponse> {
        return this.api.getCustomer(param.customerId,  options).toPromise();
    }

    /**
     * Use this endpoint to get a specific customer using its external Id.
     * Get customer by externalId
     * @param param the request object
     */
    public getCustomerByExternalIdWithHttpInfo(param: CustomersApiGetCustomerByExternalIdRequest, options?: Configuration): Promise<HttpInfo<GetCustomerResponse>> {
        return this.api.getCustomerByExternalIdWithHttpInfo(param.externalId,  options).toPromise();
    }

    /**
     * Use this endpoint to get a specific customer using its external Id.
     * Get customer by externalId
     * @param param the request object
     */
    public getCustomerByExternalId(param: CustomersApiGetCustomerByExternalIdRequest, options?: Configuration): Promise<GetCustomerResponse> {
        return this.api.getCustomerByExternalId(param.externalId,  options).toPromise();
    }

    /**
     * Use this endpoint to get a specific customer using its integration provider and identifier.
     * Get customer by integration id
     * @param param the request object
     */
    public getCustomerByIntegrationIdWithHttpInfo(param: CustomersApiGetCustomerByIntegrationIdRequest, options?: Configuration): Promise<HttpInfo<GetCustomerByIntegrationIdResponse>> {
        return this.api.getCustomerByIntegrationIdWithHttpInfo(param.integrationType, param.integrationId,  options).toPromise();
    }

    /**
     * Use this endpoint to get a specific customer using its integration provider and identifier.
     * Get customer by integration id
     * @param param the request object
     */
    public getCustomerByIntegrationId(param: CustomersApiGetCustomerByIntegrationIdRequest, options?: Configuration): Promise<GetCustomerByIntegrationIdResponse> {
        return this.api.getCustomerByIntegrationId(param.integrationType, param.integrationId,  options).toPromise();
    }

    /**
     * Use this endpoint to get a specific customer using its name.
     * Get customer by name
     * @param param the request object
     */
    public getCustomerByNameWithHttpInfo(param: CustomersApiGetCustomerByNameRequest, options?: Configuration): Promise<HttpInfo<GetCustomerByNameResponse>> {
        return this.api.getCustomerByNameWithHttpInfo(param.name,  options).toPromise();
    }

    /**
     * Use this endpoint to get a specific customer using its name.
     * Get customer by name
     * @param param the request object
     */
    public getCustomerByName(param: CustomersApiGetCustomerByNameRequest, options?: Configuration): Promise<GetCustomerByNameResponse> {
        return this.api.getCustomerByName(param.name,  options).toPromise();
    }

    /**
     * Use this endpoint to get the products consumptions by the customer id.
     * Get products consumptions by customer id
     * @param param the request object
     */
    public getCustomerProductsConsumptionsWithHttpInfo(param: CustomersApiGetCustomerProductsConsumptionsRequest, options?: Configuration): Promise<HttpInfo<GetCustomerProductsConsumptionsResponse>> {
        return this.api.getCustomerProductsConsumptionsWithHttpInfo(param.customerId,  options).toPromise();
    }

    /**
     * Use this endpoint to get the products consumptions by the customer id.
     * Get products consumptions by customer id
     * @param param the request object
     */
    public getCustomerProductsConsumptions(param: CustomersApiGetCustomerProductsConsumptionsRequest, options?: Configuration): Promise<GetCustomerProductsConsumptionsResponse> {
        return this.api.getCustomerProductsConsumptions(param.customerId,  options).toPromise();
    }

    /**
     * Use this endpoint to get the products consumptions by the customer alias.
     * Get products consumptions by customer alias
     * @param param the request object
     */
    public getCustomerProductsConsumptionsByAliasWithHttpInfo(param: CustomersApiGetCustomerProductsConsumptionsByAliasRequest, options?: Configuration): Promise<HttpInfo<GetCustomerProductsConsumptionsByAliasResponse>> {
        return this.api.getCustomerProductsConsumptionsByAliasWithHttpInfo(param.alias,  options).toPromise();
    }

    /**
     * Use this endpoint to get the products consumptions by the customer alias.
     * Get products consumptions by customer alias
     * @param param the request object
     */
    public getCustomerProductsConsumptionsByAlias(param: CustomersApiGetCustomerProductsConsumptionsByAliasRequest, options?: Configuration): Promise<GetCustomerProductsConsumptionsByAliasResponse> {
        return this.api.getCustomerProductsConsumptionsByAlias(param.alias,  options).toPromise();
    }

    /**
     * Use this endpoint to get the number of seats a customer is billed for in the current billing period of each subscription product whose seats are measured by a meter. The quantity is calculated live with the rule invoices use — the higher of the seats on the contract and the peak usage of the period so far — so it is up to date before the next invoice exists and after the invoice of the period was approved.
     * Get customer quantities
     * @param param the request object
     */
    public getCustomerQuantitiesWithHttpInfo(param: CustomersApiGetCustomerQuantitiesRequest, options?: Configuration): Promise<HttpInfo<GetCustomerQuantitiesResponse>> {
        return this.api.getCustomerQuantitiesWithHttpInfo(param.customerId,  options).toPromise();
    }

    /**
     * Use this endpoint to get the number of seats a customer is billed for in the current billing period of each subscription product whose seats are measured by a meter. The quantity is calculated live with the rule invoices use — the higher of the seats on the contract and the peak usage of the period so far — so it is up to date before the next invoice exists and after the invoice of the period was approved.
     * Get customer quantities
     * @param param the request object
     */
    public getCustomerQuantities(param: CustomersApiGetCustomerQuantitiesRequest, options?: Configuration): Promise<GetCustomerQuantitiesResponse> {
        return this.api.getCustomerQuantities(param.customerId,  options).toPromise();
    }

    /**
     * Get a Customer relation by id.
     * Get Customer relation
     * @param param the request object
     */
    public getCustomerRelationWithHttpInfo(param: CustomersApiGetCustomerRelationRequest, options?: Configuration): Promise<HttpInfo<GetCustomerRelationResponse>> {
        return this.api.getCustomerRelationWithHttpInfo(param.customerRelationId,  options).toPromise();
    }

    /**
     * Get a Customer relation by id.
     * Get Customer relation
     * @param param the request object
     */
    public getCustomerRelation(param: CustomersApiGetCustomerRelationRequest, options?: Configuration): Promise<GetCustomerRelationResponse> {
        return this.api.getCustomerRelation(param.customerRelationId,  options).toPromise();
    }

    /**
     * Get a list of Customers.
     * List Customers
     * @param param the request object
     */
    public listCustomersWithHttpInfo(param: CustomersApiListCustomersRequest = {}, options?: Configuration): Promise<HttpInfo<ListCustomersResponse>> {
        return this.api.listCustomersWithHttpInfo(param.status, param.limit, param.cursor,  options).toPromise();
    }

    /**
     * Get a list of Customers.
     * List Customers
     * @param param the request object
     */
    public listCustomers(param: CustomersApiListCustomersRequest = {}, options?: Configuration): Promise<ListCustomersResponse> {
        return this.api.listCustomers(param.status, param.limit, param.cursor,  options).toPromise();
    }

    /**
     * Update a Customer by id.
     * Update Customer
     * @param param the request object
     */
    public updateCustomerWithHttpInfo(param: CustomersApiUpdateCustomerRequest, options?: Configuration): Promise<HttpInfo<UpdateCustomerResponse>> {
        return this.api.updateCustomerWithHttpInfo(param.updateCustomerRequest, param.customerId,  options).toPromise();
    }

    /**
     * Update a Customer by id.
     * Update Customer
     * @param param the request object
     */
    public updateCustomer(param: CustomersApiUpdateCustomerRequest, options?: Configuration): Promise<UpdateCustomerResponse> {
        return this.api.updateCustomer(param.updateCustomerRequest, param.customerId,  options).toPromise();
    }

}

import { ObservableEventsApi } from "./ObservableAPI";
import { EventsApiRequestFactory, EventsApiResponseProcessor} from "../apis/EventsApi";

export interface EventsApiDeleteEventByRefIdRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof EventsApideleteEventByRefId
     */
    refId: string
}

export interface EventsApiDeleteEventsByRefsRequest {
    /**
     * A list of event refs to delete. The request deletes the matching events for the authenticated account.
     * @type DeleteEventsByRefsRequest
     * @memberof EventsApideleteEventsByRefs
     */
    deleteEventsByRefsRequest: DeleteEventsByRefsRequest
}

export interface EventsApiGetEventByRefIdRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof EventsApigetEventByRefId
     */
    refId: string
}

export interface EventsApiQueryEventsRequest {
    /**
     * 
     * Defaults to: undefined
     * @type Date
     * @memberof EventsApiqueryEvents
     */
    startTime: Date
    /**
     * 
     * Defaults to: undefined
     * @type Date
     * @memberof EventsApiqueryEvents
     */
    endTime: Date
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof EventsApiqueryEvents
     */
    eventName?: string
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof EventsApiqueryEvents
     */
    customerAlias?: string
    /**
     * 
     * Minimum: 1
     * Maximum: 1000
     * Defaults to: 10
     * @type number
     * @memberof EventsApiqueryEvents
     */
    limit?: number
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof EventsApiqueryEvents
     */
    cursor?: string
}

export interface EventsApiSendEventsRequest {
    /**
     * An array of events following the EventInput schema. This request body should be included in the PUT request to \&#39;/events\&#39;       Up to 1000 events or a total payload max size of 256KB
     * @type SendEventsRequest
     * @memberof EventsApisendEvents
     */
    sendEventsRequest: SendEventsRequest
}

export interface EventsApiSendEventsDryRunRequest {
    /**
     * An array of events following the EventInput schema. This request body should be included in the PUT request to \&#39;/events\&#39;       Up to 1000 events or a total payload max size of 256KB
     * @type EventsDryRunRequest
     * @memberof EventsApisendEventsDryRun
     */
    eventsDryRunRequest: EventsDryRunRequest
}

export interface EventsApiV2DeleteEventByRefIdRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof EventsApiv2DeleteEventByRefId
     */
    refId: string
}

export interface EventsApiV2DeleteEventsByRefsRequest {
    /**
     * A list of event refs to delete. The request deletes the matching events for the authenticated account.
     * @type V2DeleteEventsByRefsRequest
     * @memberof EventsApiv2DeleteEventsByRefs
     */
    v2DeleteEventsByRefsRequest: V2DeleteEventsByRefsRequest
}

export interface EventsApiV2GetEventByRefIdRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof EventsApiv2GetEventByRefId
     */
    refId: string
}

export interface EventsApiV2QueryEventsRequest {
    /**
     * 
     * Defaults to: undefined
     * @type Date
     * @memberof EventsApiv2QueryEvents
     */
    startTime: Date
    /**
     * 
     * Defaults to: undefined
     * @type Date
     * @memberof EventsApiv2QueryEvents
     */
    endTime: Date
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof EventsApiv2QueryEvents
     */
    eventName?: string
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof EventsApiv2QueryEvents
     */
    customerAlias?: string
    /**
     * 
     * Minimum: 1
     * Maximum: 1000
     * Defaults to: 10
     * @type number
     * @memberof EventsApiv2QueryEvents
     */
    limit?: number
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof EventsApiv2QueryEvents
     */
    cursor?: string
}

export interface EventsApiV2QueryEventsAggregationRequest {
    /**
     * Configuration for aggregating events by meters and time grouping.
     * @type V2QueryEventsAggregationRequest
     * @memberof EventsApiv2QueryEventsAggregation
     */
    v2QueryEventsAggregationRequest: V2QueryEventsAggregationRequest
}

export interface EventsApiV2SendEventsRequest {
    /**
     * An array of events following the EventInput schema. Up to 1000 events or a total payload max size of 256KB
     * @type V2SendEventsRequest
     * @memberof EventsApiv2SendEvents
     */
    v2SendEventsRequest: V2SendEventsRequest
}

export interface EventsApiV2SendEventsDryRunRequest {
    /**
     * An array of events following the EventInput schema. Up to 1000 events or a total payload max size of 256KB
     * @type V2EventsDryRunRequest
     * @memberof EventsApiv2SendEventsDryRun
     */
    v2EventsDryRunRequest: V2EventsDryRunRequest
}

export class ObjectEventsApi {
    private api: ObservableEventsApi

    public constructor(configuration: Configuration, requestFactory?: EventsApiRequestFactory, responseProcessor?: EventsApiResponseProcessor) {
        this.api = new ObservableEventsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Use this endpoint to remove a specific event using its reference ID.
     * Delete an event by refId
     * @param param the request object
     */
    public deleteEventByRefIdWithHttpInfo(param: EventsApiDeleteEventByRefIdRequest, options?: Configuration): Promise<HttpInfo<DeleteEventResponse>> {
        return this.api.deleteEventByRefIdWithHttpInfo(param.refId,  options).toPromise();
    }

    /**
     * Use this endpoint to remove a specific event using its reference ID.
     * Delete an event by refId
     * @param param the request object
     */
    public deleteEventByRefId(param: EventsApiDeleteEventByRefIdRequest, options?: Configuration): Promise<DeleteEventResponse> {
        return this.api.deleteEventByRefId(param.refId,  options).toPromise();
    }

    /**
     * Delete multiple events, identified by ref, in a single request.
     * Delete events by refs
     * @param param the request object
     */
    public deleteEventsByRefsWithHttpInfo(param: EventsApiDeleteEventsByRefsRequest, options?: Configuration): Promise<HttpInfo<DeleteEventsByRefsResponse>> {
        return this.api.deleteEventsByRefsWithHttpInfo(param.deleteEventsByRefsRequest,  options).toPromise();
    }

    /**
     * Delete multiple events, identified by ref, in a single request.
     * Delete events by refs
     * @param param the request object
     */
    public deleteEventsByRefs(param: EventsApiDeleteEventsByRefsRequest, options?: Configuration): Promise<DeleteEventsByRefsResponse> {
        return this.api.deleteEventsByRefs(param.deleteEventsByRefsRequest,  options).toPromise();
    }

    /**
     * Use this endpoint to get a specific event using its reference ID.
     * Get event by refId
     * @param param the request object
     */
    public getEventByRefIdWithHttpInfo(param: EventsApiGetEventByRefIdRequest, options?: Configuration): Promise<HttpInfo<GetEventResponse>> {
        return this.api.getEventByRefIdWithHttpInfo(param.refId,  options).toPromise();
    }

    /**
     * Use this endpoint to get a specific event using its reference ID.
     * Get event by refId
     * @param param the request object
     */
    public getEventByRefId(param: EventsApiGetEventByRefIdRequest, options?: Configuration): Promise<GetEventResponse> {
        return this.api.getEventByRefId(param.refId,  options).toPromise();
    }

    /**
     * Fetch events occurring within a specified timestamp range. An optional event name can be provided to further filter the events.
     * Query events by timestamp period and optional event name
     * @param param the request object
     */
    public queryEventsWithHttpInfo(param: EventsApiQueryEventsRequest, options?: Configuration): Promise<HttpInfo<QueryEventsResponse>> {
        return this.api.queryEventsWithHttpInfo(param.startTime, param.endTime, param.eventName, param.customerAlias, param.limit, param.cursor,  options).toPromise();
    }

    /**
     * Fetch events occurring within a specified timestamp range. An optional event name can be provided to further filter the events.
     * Query events by timestamp period and optional event name
     * @param param the request object
     */
    public queryEvents(param: EventsApiQueryEventsRequest, options?: Configuration): Promise<QueryEventsResponse> {
        return this.api.queryEvents(param.startTime, param.endTime, param.eventName, param.customerAlias, param.limit, param.cursor,  options).toPromise();
    }

    /**
     * Use this endpoint to send an array of events for processing and storage. Make sure to comply with the request schema for each event.
     * Submit a batch of events for ingestion
     * @param param the request object
     */
    public sendEventsWithHttpInfo(param: EventsApiSendEventsRequest, options?: Configuration): Promise<HttpInfo<SendEventsResponse>> {
        return this.api.sendEventsWithHttpInfo(param.sendEventsRequest,  options).toPromise();
    }

    /**
     * Use this endpoint to send an array of events for processing and storage. Make sure to comply with the request schema for each event.
     * Submit a batch of events for ingestion
     * @param param the request object
     */
    public sendEvents(param: EventsApiSendEventsRequest, options?: Configuration): Promise<SendEventsResponse> {
        return this.api.sendEvents(param.sendEventsRequest,  options).toPromise();
    }

    /**
     * Use this endpoint to send an array of events for processing. Make sure to comply with the request schema for each event. NOTE: this is a dry run and will not result in actual storage of the events.
     * Submit a batch of events for testing
     * @param param the request object
     */
    public sendEventsDryRunWithHttpInfo(param: EventsApiSendEventsDryRunRequest, options?: Configuration): Promise<HttpInfo<EventsDryRunResponse>> {
        return this.api.sendEventsDryRunWithHttpInfo(param.eventsDryRunRequest,  options).toPromise();
    }

    /**
     * Use this endpoint to send an array of events for processing. Make sure to comply with the request schema for each event. NOTE: this is a dry run and will not result in actual storage of the events.
     * Submit a batch of events for testing
     * @param param the request object
     */
    public sendEventsDryRun(param: EventsApiSendEventsDryRunRequest, options?: Configuration): Promise<EventsDryRunResponse> {
        return this.api.sendEventsDryRun(param.eventsDryRunRequest,  options).toPromise();
    }

    /**
     * Use this endpoint to remove a specific event using its reference ID (v2).
     * Delete an event by refId (v2)
     * @param param the request object
     */
    public v2DeleteEventByRefIdWithHttpInfo(param: EventsApiV2DeleteEventByRefIdRequest, options?: Configuration): Promise<HttpInfo<V2DeleteEventResponse>> {
        return this.api.v2DeleteEventByRefIdWithHttpInfo(param.refId,  options).toPromise();
    }

    /**
     * Use this endpoint to remove a specific event using its reference ID (v2).
     * Delete an event by refId (v2)
     * @param param the request object
     */
    public v2DeleteEventByRefId(param: EventsApiV2DeleteEventByRefIdRequest, options?: Configuration): Promise<V2DeleteEventResponse> {
        return this.api.v2DeleteEventByRefId(param.refId,  options).toPromise();
    }

    /**
     * Delete multiple events, identified by ref, in a single request (v2).
     * Delete events by refs (v2)
     * @param param the request object
     */
    public v2DeleteEventsByRefsWithHttpInfo(param: EventsApiV2DeleteEventsByRefsRequest, options?: Configuration): Promise<HttpInfo<V2DeleteEventsByRefsResponse>> {
        return this.api.v2DeleteEventsByRefsWithHttpInfo(param.v2DeleteEventsByRefsRequest,  options).toPromise();
    }

    /**
     * Delete multiple events, identified by ref, in a single request (v2).
     * Delete events by refs (v2)
     * @param param the request object
     */
    public v2DeleteEventsByRefs(param: EventsApiV2DeleteEventsByRefsRequest, options?: Configuration): Promise<V2DeleteEventsByRefsResponse> {
        return this.api.v2DeleteEventsByRefs(param.v2DeleteEventsByRefsRequest,  options).toPromise();
    }

    /**
     * Use this endpoint to get a specific event using its reference ID (v2).
     * Get event by refId (v2)
     * @param param the request object
     */
    public v2GetEventByRefIdWithHttpInfo(param: EventsApiV2GetEventByRefIdRequest, options?: Configuration): Promise<HttpInfo<V2GetEventResponse>> {
        return this.api.v2GetEventByRefIdWithHttpInfo(param.refId,  options).toPromise();
    }

    /**
     * Use this endpoint to get a specific event using its reference ID (v2).
     * Get event by refId (v2)
     * @param param the request object
     */
    public v2GetEventByRefId(param: EventsApiV2GetEventByRefIdRequest, options?: Configuration): Promise<V2GetEventResponse> {
        return this.api.v2GetEventByRefId(param.refId,  options).toPromise();
    }

    /**
     * Fetch events occurring within a specified timestamp range via the events-service (ClickHouse-backed).
     * Query events by timestamp period and optional event name (v2)
     * @param param the request object
     */
    public v2QueryEventsWithHttpInfo(param: EventsApiV2QueryEventsRequest, options?: Configuration): Promise<HttpInfo<V2QueryEventsResponse>> {
        return this.api.v2QueryEventsWithHttpInfo(param.startTime, param.endTime, param.eventName, param.customerAlias, param.limit, param.cursor,  options).toPromise();
    }

    /**
     * Fetch events occurring within a specified timestamp range via the events-service (ClickHouse-backed).
     * Query events by timestamp period and optional event name (v2)
     * @param param the request object
     */
    public v2QueryEvents(param: EventsApiV2QueryEventsRequest, options?: Configuration): Promise<V2QueryEventsResponse> {
        return this.api.v2QueryEvents(param.startTime, param.endTime, param.eventName, param.customerAlias, param.limit, param.cursor,  options).toPromise();
    }

    /**
     * Aggregate events by meters and time grouping via the events-service.
     * Aggregate events (v2)
     * @param param the request object
     */
    public v2QueryEventsAggregationWithHttpInfo(param: EventsApiV2QueryEventsAggregationRequest, options?: Configuration): Promise<HttpInfo<V2QueryEventsAggregationResponse>> {
        return this.api.v2QueryEventsAggregationWithHttpInfo(param.v2QueryEventsAggregationRequest,  options).toPromise();
    }

    /**
     * Aggregate events by meters and time grouping via the events-service.
     * Aggregate events (v2)
     * @param param the request object
     */
    public v2QueryEventsAggregation(param: EventsApiV2QueryEventsAggregationRequest, options?: Configuration): Promise<V2QueryEventsAggregationResponse> {
        return this.api.v2QueryEventsAggregation(param.v2QueryEventsAggregationRequest,  options).toPromise();
    }

    /**
     * Submit a batch of events for ingestion via the events-service.
     * Submit a batch of events for ingestion (v2)
     * @param param the request object
     */
    public v2SendEventsWithHttpInfo(param: EventsApiV2SendEventsRequest, options?: Configuration): Promise<HttpInfo<V2SendEventsResponse>> {
        return this.api.v2SendEventsWithHttpInfo(param.v2SendEventsRequest,  options).toPromise();
    }

    /**
     * Submit a batch of events for ingestion via the events-service.
     * Submit a batch of events for ingestion (v2)
     * @param param the request object
     */
    public v2SendEvents(param: EventsApiV2SendEventsRequest, options?: Configuration): Promise<V2SendEventsResponse> {
        return this.api.v2SendEvents(param.v2SendEventsRequest,  options).toPromise();
    }

    /**
     * Submit a batch of events for testing via the events-service. NOTE: this is a dry run and will not store the events.
     * Submit a batch of events for testing (v2)
     * @param param the request object
     */
    public v2SendEventsDryRunWithHttpInfo(param: EventsApiV2SendEventsDryRunRequest, options?: Configuration): Promise<HttpInfo<V2EventsDryRunResponse>> {
        return this.api.v2SendEventsDryRunWithHttpInfo(param.v2EventsDryRunRequest,  options).toPromise();
    }

    /**
     * Submit a batch of events for testing via the events-service. NOTE: this is a dry run and will not store the events.
     * Submit a batch of events for testing (v2)
     * @param param the request object
     */
    public v2SendEventsDryRun(param: EventsApiV2SendEventsDryRunRequest, options?: Configuration): Promise<V2EventsDryRunResponse> {
        return this.api.v2SendEventsDryRun(param.v2EventsDryRunRequest,  options).toPromise();
    }

}

import { ObservableInvoicesApi } from "./ObservableAPI";
import { InvoicesApiRequestFactory, InvoicesApiResponseProcessor} from "../apis/InvoicesApi";

export interface InvoicesApiCancelInvoiceRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof InvoicesApicancelInvoice
     */
    invoiceId: string
}

export interface InvoicesApiDeleteInvoiceRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof InvoicesApideleteInvoice
     */
    invoiceId: string
}

export interface InvoicesApiGetInvoiceRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof InvoicesApigetInvoice
     */
    invoiceId: string
}

export interface InvoicesApiGetInvoicePaymentStatusRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof InvoicesApigetInvoicePaymentStatus
     */
    invoiceId: string
}

export interface InvoicesApiListInvoicesRequest {
    /**
     * 
     * Minimum: 1
     * Maximum: 1000
     * Defaults to: 10
     * @type number
     * @memberof InvoicesApilistInvoices
     */
    limit?: number
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof InvoicesApilistInvoices
     */
    cursor?: string
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof InvoicesApilistInvoices
     */
    customerId?: string
    /**
     * 
     * Defaults to: undefined
     * @type InvoiceBillingStatus
     * @memberof InvoicesApilistInvoices
     */
    billingStatus?: InvoiceBillingStatus
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof InvoicesApilistInvoices
     */
    issuedAfter?: string
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof InvoicesApilistInvoices
     */
    issuedBefore?: string
}

export interface InvoicesApiRecordInvoicePaymentRequest {
    /**
     * 
     * @type RecordInvoicePaymentRequest
     * @memberof InvoicesApirecordInvoicePayment
     */
    recordInvoicePaymentRequest: RecordInvoicePaymentRequest
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof InvoicesApirecordInvoicePayment
     */
    invoiceId: string
}

export interface InvoicesApiReissueInvoiceRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof InvoicesApireissueInvoice
     */
    invoiceId: string
}

export interface InvoicesApiUpdateInvoiceDueDateRequest {
    /**
     * 
     * @type UpdateInvoiceDueDateRequest
     * @memberof InvoicesApiupdateInvoiceDueDate
     */
    updateInvoiceDueDateRequest: UpdateInvoiceDueDateRequest
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof InvoicesApiupdateInvoiceDueDate
     */
    invoiceId: string
}

export interface InvoicesApiUpdateInvoiceIssueDateRequest {
    /**
     * 
     * @type UpdateInvoiceIssueDateRequest
     * @memberof InvoicesApiupdateInvoiceIssueDate
     */
    updateInvoiceIssueDateRequest: UpdateInvoiceIssueDateRequest
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof InvoicesApiupdateInvoiceIssueDate
     */
    invoiceId: string
}

export class ObjectInvoicesApi {
    private api: ObservableInvoicesApi

    public constructor(configuration: Configuration, requestFactory?: InvoicesApiRequestFactory, responseProcessor?: InvoicesApiResponseProcessor) {
        this.api = new ObservableInvoicesApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Use this endpoint to cancel an invoice.     Only an approved invoice with no payments recorded can be cancelled.     Cancelling an invoice cannot be undone.
     * Cancel an invoice
     * @param param the request object
     */
    public cancelInvoiceWithHttpInfo(param: InvoicesApiCancelInvoiceRequest, options?: Configuration): Promise<HttpInfo<CancelInvoiceResponse>> {
        return this.api.cancelInvoiceWithHttpInfo(param.invoiceId,  options).toPromise();
    }

    /**
     * Use this endpoint to cancel an invoice.     Only an approved invoice with no payments recorded can be cancelled.     Cancelling an invoice cannot be undone.
     * Cancel an invoice
     * @param param the request object
     */
    public cancelInvoice(param: InvoicesApiCancelInvoiceRequest, options?: Configuration): Promise<CancelInvoiceResponse> {
        return this.api.cancelInvoice(param.invoiceId,  options).toPromise();
    }

    /**
     * Delete a Invoice by id.
     * Delete Invoice
     * @param param the request object
     */
    public deleteInvoiceWithHttpInfo(param: InvoicesApiDeleteInvoiceRequest, options?: Configuration): Promise<HttpInfo<DeleteInvoiceResponse>> {
        return this.api.deleteInvoiceWithHttpInfo(param.invoiceId,  options).toPromise();
    }

    /**
     * Delete a Invoice by id.
     * Delete Invoice
     * @param param the request object
     */
    public deleteInvoice(param: InvoicesApiDeleteInvoiceRequest, options?: Configuration): Promise<DeleteInvoiceResponse> {
        return this.api.deleteInvoice(param.invoiceId,  options).toPromise();
    }

    /**
     * Get a Invoice by id.
     * Get Invoice
     * @param param the request object
     */
    public getInvoiceWithHttpInfo(param: InvoicesApiGetInvoiceRequest, options?: Configuration): Promise<HttpInfo<GetInvoiceResponse>> {
        return this.api.getInvoiceWithHttpInfo(param.invoiceId,  options).toPromise();
    }

    /**
     * Get a Invoice by id.
     * Get Invoice
     * @param param the request object
     */
    public getInvoice(param: InvoicesApiGetInvoiceRequest, options?: Configuration): Promise<GetInvoiceResponse> {
        return this.api.getInvoice(param.invoiceId,  options).toPromise();
    }

    /**
     * Use this endpoint to retrieve payment status information for a specific invoice, including payment status, amount due, amount paid, total, due date, paid date, and invoice PDF URL.
     * Get invoice payment status
     * @param param the request object
     */
    public getInvoicePaymentStatusWithHttpInfo(param: InvoicesApiGetInvoicePaymentStatusRequest, options?: Configuration): Promise<HttpInfo<InvoicePaymentStatusResponse>> {
        return this.api.getInvoicePaymentStatusWithHttpInfo(param.invoiceId,  options).toPromise();
    }

    /**
     * Use this endpoint to retrieve payment status information for a specific invoice, including payment status, amount due, amount paid, total, due date, paid date, and invoice PDF URL.
     * Get invoice payment status
     * @param param the request object
     */
    public getInvoicePaymentStatus(param: InvoicesApiGetInvoicePaymentStatusRequest, options?: Configuration): Promise<InvoicePaymentStatusResponse> {
        return this.api.getInvoicePaymentStatus(param.invoiceId,  options).toPromise();
    }

    /**
     * List invoices for the account. Optionally filter by customerId to retrieve invoices for a specific customer.
     * List invoices
     * @param param the request object
     */
    public listInvoicesWithHttpInfo(param: InvoicesApiListInvoicesRequest = {}, options?: Configuration): Promise<HttpInfo<ListInvoicesResponse>> {
        return this.api.listInvoicesWithHttpInfo(param.limit, param.cursor, param.customerId, param.billingStatus, param.issuedAfter, param.issuedBefore,  options).toPromise();
    }

    /**
     * List invoices for the account. Optionally filter by customerId to retrieve invoices for a specific customer.
     * List invoices
     * @param param the request object
     */
    public listInvoices(param: InvoicesApiListInvoicesRequest = {}, options?: Configuration): Promise<ListInvoicesResponse> {
        return this.api.listInvoices(param.limit, param.cursor, param.customerId, param.billingStatus, param.issuedAfter, param.issuedBefore,  options).toPromise();
    }

    /**
     * Use this endpoint to record a payment on an approved invoice.     Provide the amount and an idempotencyKey in the request body.     Partial payments are allowed. When the amount is higher than what is still owed, the invoice is marked as paid and the excess is added as a credit to the customer.     That credit is not exported as a credit memo to a connected accounting system.     The idempotencyKey makes a retry safe: repeating a request with the same key and the same body does not record a second payment, and the same key with a different body is rejected.     An idempotencyKey is remembered for 24 hours.     A request whose transactionId is already recorded on the invoice is refused.     If a request with the same idempotencyKey is still being processed or ended without a result, the answer is a conflict: retry after a short delay, and if the answer stays the same, read the invoice to check whether the payment was recorded and, if it was not, send the request again with a new idempotencyKey.     A recorded payment cannot be edited or deleted through the API.
     * Record a payment on an invoice
     * @param param the request object
     */
    public recordInvoicePaymentWithHttpInfo(param: InvoicesApiRecordInvoicePaymentRequest, options?: Configuration): Promise<HttpInfo<RecordInvoicePaymentResponse>> {
        return this.api.recordInvoicePaymentWithHttpInfo(param.recordInvoicePaymentRequest, param.invoiceId,  options).toPromise();
    }

    /**
     * Use this endpoint to record a payment on an approved invoice.     Provide the amount and an idempotencyKey in the request body.     Partial payments are allowed. When the amount is higher than what is still owed, the invoice is marked as paid and the excess is added as a credit to the customer.     That credit is not exported as a credit memo to a connected accounting system.     The idempotencyKey makes a retry safe: repeating a request with the same key and the same body does not record a second payment, and the same key with a different body is rejected.     An idempotencyKey is remembered for 24 hours.     A request whose transactionId is already recorded on the invoice is refused.     If a request with the same idempotencyKey is still being processed or ended without a result, the answer is a conflict: retry after a short delay, and if the answer stays the same, read the invoice to check whether the payment was recorded and, if it was not, send the request again with a new idempotencyKey.     A recorded payment cannot be edited or deleted through the API.
     * Record a payment on an invoice
     * @param param the request object
     */
    public recordInvoicePayment(param: InvoicesApiRecordInvoicePaymentRequest, options?: Configuration): Promise<RecordInvoicePaymentResponse> {
        return this.api.recordInvoicePayment(param.recordInvoicePaymentRequest, param.invoiceId,  options).toPromise();
    }

    /**
     * Use this endpoint to reissue an invoice: the original invoice is cancelled and a replacement is produced.     Only an approved invoice with no payments or credits applied that is not linked to a parent or child invoice can be reissued.     The original invoice is cancelled and cannot be restored.     For a manually created invoice, the replacement is created right away and its id is returned in replacementInvoiceId by this call only. Store it, because calling this endpoint again for that invoice is refused.     For an invoice generated from a contract, replacementInvoiceId is null at first because the replacement is generated shortly after the request. Calling this endpoint again returns the replacement\'s id once it exists and can be matched to this invoice; otherwise it returns null and asks again for the replacement to be generated.     A replacement can be read through GET /invoices/{invoiceId} only once it has finished calculating, because invoices that are still being calculated are not returned.     Invoice reissue must be enabled for your account.
     * Reissue an invoice
     * @param param the request object
     */
    public reissueInvoiceWithHttpInfo(param: InvoicesApiReissueInvoiceRequest, options?: Configuration): Promise<HttpInfo<ReissueInvoiceResponse>> {
        return this.api.reissueInvoiceWithHttpInfo(param.invoiceId,  options).toPromise();
    }

    /**
     * Use this endpoint to reissue an invoice: the original invoice is cancelled and a replacement is produced.     Only an approved invoice with no payments or credits applied that is not linked to a parent or child invoice can be reissued.     The original invoice is cancelled and cannot be restored.     For a manually created invoice, the replacement is created right away and its id is returned in replacementInvoiceId by this call only. Store it, because calling this endpoint again for that invoice is refused.     For an invoice generated from a contract, replacementInvoiceId is null at first because the replacement is generated shortly after the request. Calling this endpoint again returns the replacement\'s id once it exists and can be matched to this invoice; otherwise it returns null and asks again for the replacement to be generated.     A replacement can be read through GET /invoices/{invoiceId} only once it has finished calculating, because invoices that are still being calculated are not returned.     Invoice reissue must be enabled for your account.
     * Reissue an invoice
     * @param param the request object
     */
    public reissueInvoice(param: InvoicesApiReissueInvoiceRequest, options?: Configuration): Promise<ReissueInvoiceResponse> {
        return this.api.reissueInvoice(param.invoiceId,  options).toPromise();
    }

    /**
     * Use this endpoint to change the due date of an invoice.     Provide the new dueDate in the request body.     The due date of an invoice that is already paid or cancelled cannot be changed.
     * Update the due date of an invoice
     * @param param the request object
     */
    public updateInvoiceDueDateWithHttpInfo(param: InvoicesApiUpdateInvoiceDueDateRequest, options?: Configuration): Promise<HttpInfo<UpdateInvoiceDueDateResponse>> {
        return this.api.updateInvoiceDueDateWithHttpInfo(param.updateInvoiceDueDateRequest, param.invoiceId,  options).toPromise();
    }

    /**
     * Use this endpoint to change the due date of an invoice.     Provide the new dueDate in the request body.     The due date of an invoice that is already paid or cancelled cannot be changed.
     * Update the due date of an invoice
     * @param param the request object
     */
    public updateInvoiceDueDate(param: InvoicesApiUpdateInvoiceDueDateRequest, options?: Configuration): Promise<UpdateInvoiceDueDateResponse> {
        return this.api.updateInvoiceDueDate(param.updateInvoiceDueDateRequest, param.invoiceId,  options).toPromise();
    }

    /**
     * Use this endpoint to change the issue date of an invoice.     Provide the new issuedAt date in the request body.     The issue date can only be changed before the invoice is approved.     Changing it recalculates the due date from the invoice\'s payment terms.
     * Update the issue date of an invoice
     * @param param the request object
     */
    public updateInvoiceIssueDateWithHttpInfo(param: InvoicesApiUpdateInvoiceIssueDateRequest, options?: Configuration): Promise<HttpInfo<UpdateInvoiceIssueDateResponse>> {
        return this.api.updateInvoiceIssueDateWithHttpInfo(param.updateInvoiceIssueDateRequest, param.invoiceId,  options).toPromise();
    }

    /**
     * Use this endpoint to change the issue date of an invoice.     Provide the new issuedAt date in the request body.     The issue date can only be changed before the invoice is approved.     Changing it recalculates the due date from the invoice\'s payment terms.
     * Update the issue date of an invoice
     * @param param the request object
     */
    public updateInvoiceIssueDate(param: InvoicesApiUpdateInvoiceIssueDateRequest, options?: Configuration): Promise<UpdateInvoiceIssueDateResponse> {
        return this.api.updateInvoiceIssueDate(param.updateInvoiceIssueDateRequest, param.invoiceId,  options).toPromise();
    }

}

import { ObservableMeasurementsApi } from "./ObservableAPI";
import { MeasurementsApiRequestFactory, MeasurementsApiResponseProcessor} from "../apis/MeasurementsApi";

export interface MeasurementsApiCreateMeasurementRequest {
    /**
     * 
     * @type CreateMeasurementRequest
     * @memberof MeasurementsApicreateMeasurement
     */
    createMeasurementRequest: CreateMeasurementRequest
}

export interface MeasurementsApiDeleteMeasurementRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof MeasurementsApideleteMeasurement
     */
    measurementId: string
}

export interface MeasurementsApiGetMeasurementRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof MeasurementsApigetMeasurement
     */
    measurementId: string
}

export interface MeasurementsApiListMeasurementsRequest {
    /**
     * 
     * Minimum: 1
     * Maximum: 1000
     * Defaults to: 10
     * @type number
     * @memberof MeasurementsApilistMeasurements
     */
    limit?: number
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof MeasurementsApilistMeasurements
     */
    cursor?: string
}

export class ObjectMeasurementsApi {
    private api: ObservableMeasurementsApi

    public constructor(configuration: Configuration, requestFactory?: MeasurementsApiRequestFactory, responseProcessor?: MeasurementsApiResponseProcessor) {
        this.api = new ObservableMeasurementsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new Measurement.
     * Create Measurement
     * @param param the request object
     */
    public createMeasurementWithHttpInfo(param: MeasurementsApiCreateMeasurementRequest, options?: Configuration): Promise<HttpInfo<CreateMeasurementResponse>> {
        return this.api.createMeasurementWithHttpInfo(param.createMeasurementRequest,  options).toPromise();
    }

    /**
     * Create a new Measurement.
     * Create Measurement
     * @param param the request object
     */
    public createMeasurement(param: MeasurementsApiCreateMeasurementRequest, options?: Configuration): Promise<CreateMeasurementResponse> {
        return this.api.createMeasurement(param.createMeasurementRequest,  options).toPromise();
    }

    /**
     * Delete a Measurement by id.
     * Delete Measurement
     * @param param the request object
     */
    public deleteMeasurementWithHttpInfo(param: MeasurementsApiDeleteMeasurementRequest, options?: Configuration): Promise<HttpInfo<DeleteMeasurementResponse>> {
        return this.api.deleteMeasurementWithHttpInfo(param.measurementId,  options).toPromise();
    }

    /**
     * Delete a Measurement by id.
     * Delete Measurement
     * @param param the request object
     */
    public deleteMeasurement(param: MeasurementsApiDeleteMeasurementRequest, options?: Configuration): Promise<DeleteMeasurementResponse> {
        return this.api.deleteMeasurement(param.measurementId,  options).toPromise();
    }

    /**
     * Get a Measurement by id.
     * Get Measurement
     * @param param the request object
     */
    public getMeasurementWithHttpInfo(param: MeasurementsApiGetMeasurementRequest, options?: Configuration): Promise<HttpInfo<GetMeasurementResponse>> {
        return this.api.getMeasurementWithHttpInfo(param.measurementId,  options).toPromise();
    }

    /**
     * Get a Measurement by id.
     * Get Measurement
     * @param param the request object
     */
    public getMeasurement(param: MeasurementsApiGetMeasurementRequest, options?: Configuration): Promise<GetMeasurementResponse> {
        return this.api.getMeasurement(param.measurementId,  options).toPromise();
    }

    /**
     * Get a list of Measurements.
     * List Measurements
     * @param param the request object
     */
    public listMeasurementsWithHttpInfo(param: MeasurementsApiListMeasurementsRequest = {}, options?: Configuration): Promise<HttpInfo<ListMeasurementsResponse>> {
        return this.api.listMeasurementsWithHttpInfo(param.limit, param.cursor,  options).toPromise();
    }

    /**
     * Get a list of Measurements.
     * List Measurements
     * @param param the request object
     */
    public listMeasurements(param: MeasurementsApiListMeasurementsRequest = {}, options?: Configuration): Promise<ListMeasurementsResponse> {
        return this.api.listMeasurements(param.limit, param.cursor,  options).toPromise();
    }

}

import { ObservableMetersApi } from "./ObservableAPI";
import { MetersApiRequestFactory, MetersApiResponseProcessor} from "../apis/MetersApi";

export interface MetersApiDeleteMeterRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof MetersApideleteMeter
     */
    meterId: string
}

export interface MetersApiGetMeterRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof MetersApigetMeter
     */
    meterId: string
}

export interface MetersApiGetMeterByIntegrationIdRequest {
    /**
     * 
     * Defaults to: undefined
     * @type IntegrationProviders
     * @memberof MetersApigetMeterByIntegrationId
     */
    integrationType: IntegrationProviders
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof MetersApigetMeterByIntegrationId
     */
    integrationId: string
}

export interface MetersApiGetMeterByNameRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof MetersApigetMeterByName
     */
    name: string
}

export interface MetersApiListMetersRequest {
    /**
     * 
     * Minimum: 1
     * Maximum: 1000
     * Defaults to: 10
     * @type number
     * @memberof MetersApilistMeters
     */
    limit?: number
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof MetersApilistMeters
     */
    cursor?: string
}

export interface MetersApiUpdateMeterRequest {
    /**
     * 
     * @type UpdateMeterRequest
     * @memberof MetersApiupdateMeter
     */
    updateMeterRequest: UpdateMeterRequest
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof MetersApiupdateMeter
     */
    meterId: string
}

export class ObjectMetersApi {
    private api: ObservableMetersApi

    public constructor(configuration: Configuration, requestFactory?: MetersApiRequestFactory, responseProcessor?: MetersApiResponseProcessor) {
        this.api = new ObservableMetersApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Delete a Meter by id.
     * Delete Meter
     * @param param the request object
     */
    public deleteMeterWithHttpInfo(param: MetersApiDeleteMeterRequest, options?: Configuration): Promise<HttpInfo<DeleteMeterResponse>> {
        return this.api.deleteMeterWithHttpInfo(param.meterId,  options).toPromise();
    }

    /**
     * Delete a Meter by id.
     * Delete Meter
     * @param param the request object
     */
    public deleteMeter(param: MetersApiDeleteMeterRequest, options?: Configuration): Promise<DeleteMeterResponse> {
        return this.api.deleteMeter(param.meterId,  options).toPromise();
    }

    /**
     * Get a Meter by id.
     * Get Meter
     * @param param the request object
     */
    public getMeterWithHttpInfo(param: MetersApiGetMeterRequest, options?: Configuration): Promise<HttpInfo<GetMeterResponse>> {
        return this.api.getMeterWithHttpInfo(param.meterId,  options).toPromise();
    }

    /**
     * Get a Meter by id.
     * Get Meter
     * @param param the request object
     */
    public getMeter(param: MetersApiGetMeterRequest, options?: Configuration): Promise<GetMeterResponse> {
        return this.api.getMeter(param.meterId,  options).toPromise();
    }

    /**
     * Use this endpoint to get a specific meter using its integration provider and identifier.
     * Get meter by integration id
     * @param param the request object
     */
    public getMeterByIntegrationIdWithHttpInfo(param: MetersApiGetMeterByIntegrationIdRequest, options?: Configuration): Promise<HttpInfo<GetMeterByIntegrationIdResponse>> {
        return this.api.getMeterByIntegrationIdWithHttpInfo(param.integrationType, param.integrationId,  options).toPromise();
    }

    /**
     * Use this endpoint to get a specific meter using its integration provider and identifier.
     * Get meter by integration id
     * @param param the request object
     */
    public getMeterByIntegrationId(param: MetersApiGetMeterByIntegrationIdRequest, options?: Configuration): Promise<GetMeterByIntegrationIdResponse> {
        return this.api.getMeterByIntegrationId(param.integrationType, param.integrationId,  options).toPromise();
    }

    /**
     * Use this endpoint to get a specific meter using its name.
     * Get meter by name
     * @param param the request object
     */
    public getMeterByNameWithHttpInfo(param: MetersApiGetMeterByNameRequest, options?: Configuration): Promise<HttpInfo<GetMeterByNameResponse>> {
        return this.api.getMeterByNameWithHttpInfo(param.name,  options).toPromise();
    }

    /**
     * Use this endpoint to get a specific meter using its name.
     * Get meter by name
     * @param param the request object
     */
    public getMeterByName(param: MetersApiGetMeterByNameRequest, options?: Configuration): Promise<GetMeterByNameResponse> {
        return this.api.getMeterByName(param.name,  options).toPromise();
    }

    /**
     * Get a list of Meters.
     * List Meters
     * @param param the request object
     */
    public listMetersWithHttpInfo(param: MetersApiListMetersRequest = {}, options?: Configuration): Promise<HttpInfo<ListMetersResponse>> {
        return this.api.listMetersWithHttpInfo(param.limit, param.cursor,  options).toPromise();
    }

    /**
     * Get a list of Meters.
     * List Meters
     * @param param the request object
     */
    public listMeters(param: MetersApiListMetersRequest = {}, options?: Configuration): Promise<ListMetersResponse> {
        return this.api.listMeters(param.limit, param.cursor,  options).toPromise();
    }

    /**
     * Update a Meter by id.
     * Update Meter
     * @param param the request object
     */
    public updateMeterWithHttpInfo(param: MetersApiUpdateMeterRequest, options?: Configuration): Promise<HttpInfo<UpdateMeterResponse>> {
        return this.api.updateMeterWithHttpInfo(param.updateMeterRequest, param.meterId,  options).toPromise();
    }

    /**
     * Update a Meter by id.
     * Update Meter
     * @param param the request object
     */
    public updateMeter(param: MetersApiUpdateMeterRequest, options?: Configuration): Promise<UpdateMeterResponse> {
        return this.api.updateMeter(param.updateMeterRequest, param.meterId,  options).toPromise();
    }

}

import { ObservablePlansApi } from "./ObservableAPI";
import { PlansApiRequestFactory, PlansApiResponseProcessor} from "../apis/PlansApi";

export interface PlansApiDeletePlanRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof PlansApideletePlan
     */
    planId: string
}

export interface PlansApiGetPlanRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof PlansApigetPlan
     */
    planId: string
}

export interface PlansApiListPlansRequest {
    /**
     * 
     * Minimum: 1
     * Maximum: 1000
     * Defaults to: 10
     * @type number
     * @memberof PlansApilistPlans
     */
    limit?: number
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof PlansApilistPlans
     */
    cursor?: string
}

export class ObjectPlansApi {
    private api: ObservablePlansApi

    public constructor(configuration: Configuration, requestFactory?: PlansApiRequestFactory, responseProcessor?: PlansApiResponseProcessor) {
        this.api = new ObservablePlansApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Delete a Plan by id.
     * Delete Plan
     * @param param the request object
     */
    public deletePlanWithHttpInfo(param: PlansApiDeletePlanRequest, options?: Configuration): Promise<HttpInfo<DeletePlanResponse>> {
        return this.api.deletePlanWithHttpInfo(param.planId,  options).toPromise();
    }

    /**
     * Delete a Plan by id.
     * Delete Plan
     * @param param the request object
     */
    public deletePlan(param: PlansApiDeletePlanRequest, options?: Configuration): Promise<DeletePlanResponse> {
        return this.api.deletePlan(param.planId,  options).toPromise();
    }

    /**
     * Get a Plan by id.
     * Get Plan
     * @param param the request object
     */
    public getPlanWithHttpInfo(param: PlansApiGetPlanRequest, options?: Configuration): Promise<HttpInfo<GetPlanResponse>> {
        return this.api.getPlanWithHttpInfo(param.planId,  options).toPromise();
    }

    /**
     * Get a Plan by id.
     * Get Plan
     * @param param the request object
     */
    public getPlan(param: PlansApiGetPlanRequest, options?: Configuration): Promise<GetPlanResponse> {
        return this.api.getPlan(param.planId,  options).toPromise();
    }

    /**
     * Get a list of Plans.
     * List Plans
     * @param param the request object
     */
    public listPlansWithHttpInfo(param: PlansApiListPlansRequest = {}, options?: Configuration): Promise<HttpInfo<ListPlansResponse>> {
        return this.api.listPlansWithHttpInfo(param.limit, param.cursor,  options).toPromise();
    }

    /**
     * Get a list of Plans.
     * List Plans
     * @param param the request object
     */
    public listPlans(param: PlansApiListPlansRequest = {}, options?: Configuration): Promise<ListPlansResponse> {
        return this.api.listPlans(param.limit, param.cursor,  options).toPromise();
    }

}

import { ObservableProductConsumptionsApi } from "./ObservableAPI";
import { ProductConsumptionsApiRequestFactory, ProductConsumptionsApiResponseProcessor} from "../apis/ProductConsumptionsApi";

export interface ProductConsumptionsApiGetProductConsumptionRequest {
    /**
     * 
     * Defaults to: undefined
     * @type string
     * @memberof ProductConsumptionsApigetProductConsumption
     */
    productId: string
}

export class ObjectProductConsumptionsApi {
    private api: ObservableProductConsumptionsApi

    public constructor(configuration: Configuration, requestFactory?: ProductConsumptionsApiRequestFactory, responseProcessor?: ProductConsumptionsApiResponseProcessor) {
        this.api = new ObservableProductConsumptionsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Use this action to get the consumption data for a product
     * Get product consumption
     * @param param the request object
     */
    public getProductConsumptionWithHttpInfo(param: ProductConsumptionsApiGetProductConsumptionRequest, options?: Configuration): Promise<HttpInfo<GetProductConsumptionResponse>> {
        return this.api.getProductConsumptionWithHttpInfo(param.productId,  options).toPromise();
    }

    /**
     * Use this action to get the consumption data for a product
     * Get product consumption
     * @param param the request object
     */
    public getProductConsumption(param: ProductConsumptionsApiGetProductConsumptionRequest, options?: Configuration): Promise<GetProductConsumptionResponse> {
        return this.api.getProductConsumption(param.productId,  options).toPromise();
    }

}

import { ObservableWebhooksApi } from "./ObservableAPI";
import { WebhooksApiRequestFactory, WebhooksApiResponseProcessor} from "../apis/WebhooksApi";

export interface WebhooksApiWebhookSubscribeRequest {
    /**
     * Subscribe to webhooks and receive event notifications.
     * @type WebhookSubscribeRequest
     * @memberof WebhooksApiwebhookSubscribe
     */
    webhookSubscribeRequest: WebhookSubscribeRequest
}

export class ObjectWebhooksApi {
    private api: ObservableWebhooksApi

    public constructor(configuration: Configuration, requestFactory?: WebhooksApiRequestFactory, responseProcessor?: WebhooksApiResponseProcessor) {
        this.api = new ObservableWebhooksApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Use this endpoint to subscribe to webhooks and receive event notifications.
     * Subscribe to webhooks
     * @param param the request object
     */
    public webhookSubscribeWithHttpInfo(param: WebhooksApiWebhookSubscribeRequest, options?: Configuration): Promise<HttpInfo<void>> {
        return this.api.webhookSubscribeWithHttpInfo(param.webhookSubscribeRequest,  options).toPromise();
    }

    /**
     * Use this endpoint to subscribe to webhooks and receive event notifications.
     * Subscribe to webhooks
     * @param param the request object
     */
    public webhookSubscribe(param: WebhooksApiWebhookSubscribeRequest, options?: Configuration): Promise<void> {
        return this.api.webhookSubscribe(param.webhookSubscribeRequest,  options).toPromise();
    }

}
