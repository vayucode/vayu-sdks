# GetContractResponseContractProductsInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**DisplayName** | **string** | The display name of the product | 
**Description** | Pointer to **NullableString** | The description of the product | [optional] 
**DisableDescription** | Pointer to **NullableBool** | Whether to disable the default description on generated line items | [optional] 
**Scheduling** | [**ProductGroupProductsInnerScheduling**](ProductGroupProductsInnerScheduling.md) |  | 
**Pricing** | [**ContractPhaseProductAllOfPricing**](ContractPhaseProductAllOfPricing.md) |  | 
**CatalogProductId** | Pointer to **NullableString** | The id of the a product from the catalog to connect the contract product to | [optional] 
**ProductErpId** | Pointer to **NullableString** | The id of the product in NetSuite ERP | [optional] 
**NsClass** | Pointer to **NullableString** | The class of the product in NetSuite ERP | [optional] 
**NsClassId** | Pointer to **NullableString** | The id of the class of the product in NetSuite ERP | [optional] 
**ExternalIntegrations** | Pointer to [**[]ProductExternalIntegration**](ProductExternalIntegration.md) | Links the product to matching products in V3 integrations (e.g. Paddle). For each entry, the product is linked to that external integration after the contract is created, so invoices for this product are exported to it. At most one entry per provider. Currently only Paddle is supported. | [optional] 
**Commitment** | Pointer to [**NullableProductGroupProductsInnerCommitment**](ProductGroupProductsInnerCommitment.md) |  | [optional] 
**PaymentTerm** | Pointer to [**NullablePaymentTerm**](PaymentTerm.md) |  | [optional] 
**IsCalendarAligned** | Pointer to **bool** | Whether the invoicing period should be calendar aligned. If not provided, it will default to false. ONE_TIME and COMMERCIAL_TERMS pricing models cannot be calendar aligned. This field is ignored if the product is part of a ProductGroup. | [optional] 
**CloudProviderSettings** | Pointer to [**NullableProductCloudProviderSettings**](ProductCloudProviderSettings.md) |  | [optional] 
**ConsumesCreditProductIds** | Pointer to **[]string** | IDs of credit products whose pools are drawn down when this usage product is invoiced. Each ID matches the creditProductId of a credit grant on the same contract that funds the pool. Pools are drawn in the order listed. If omitted, no credits are applied and the product is billed at full price. Not supported inside productGroups. | [optional] 

## Methods

### NewGetContractResponseContractProductsInner

`func NewGetContractResponseContractProductsInner(displayName string, scheduling ProductGroupProductsInnerScheduling, pricing ContractPhaseProductAllOfPricing, ) *GetContractResponseContractProductsInner`

NewGetContractResponseContractProductsInner instantiates a new GetContractResponseContractProductsInner object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewGetContractResponseContractProductsInnerWithDefaults

`func NewGetContractResponseContractProductsInnerWithDefaults() *GetContractResponseContractProductsInner`

NewGetContractResponseContractProductsInnerWithDefaults instantiates a new GetContractResponseContractProductsInner object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetDisplayName

`func (o *GetContractResponseContractProductsInner) GetDisplayName() string`

GetDisplayName returns the DisplayName field if non-nil, zero value otherwise.

### GetDisplayNameOk

`func (o *GetContractResponseContractProductsInner) GetDisplayNameOk() (*string, bool)`

GetDisplayNameOk returns a tuple with the DisplayName field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDisplayName

`func (o *GetContractResponseContractProductsInner) SetDisplayName(v string)`

SetDisplayName sets DisplayName field to given value.


### GetDescription

`func (o *GetContractResponseContractProductsInner) GetDescription() string`

GetDescription returns the Description field if non-nil, zero value otherwise.

### GetDescriptionOk

`func (o *GetContractResponseContractProductsInner) GetDescriptionOk() (*string, bool)`

GetDescriptionOk returns a tuple with the Description field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDescription

`func (o *GetContractResponseContractProductsInner) SetDescription(v string)`

SetDescription sets Description field to given value.

### HasDescription

`func (o *GetContractResponseContractProductsInner) HasDescription() bool`

HasDescription returns a boolean if a field has been set.

### SetDescriptionNil

`func (o *GetContractResponseContractProductsInner) SetDescriptionNil(b bool)`

 SetDescriptionNil sets the value for Description to be an explicit nil

### UnsetDescription
`func (o *GetContractResponseContractProductsInner) UnsetDescription()`

UnsetDescription ensures that no value is present for Description, not even an explicit nil
### GetDisableDescription

`func (o *GetContractResponseContractProductsInner) GetDisableDescription() bool`

GetDisableDescription returns the DisableDescription field if non-nil, zero value otherwise.

### GetDisableDescriptionOk

`func (o *GetContractResponseContractProductsInner) GetDisableDescriptionOk() (*bool, bool)`

GetDisableDescriptionOk returns a tuple with the DisableDescription field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDisableDescription

`func (o *GetContractResponseContractProductsInner) SetDisableDescription(v bool)`

SetDisableDescription sets DisableDescription field to given value.

### HasDisableDescription

`func (o *GetContractResponseContractProductsInner) HasDisableDescription() bool`

HasDisableDescription returns a boolean if a field has been set.

### SetDisableDescriptionNil

`func (o *GetContractResponseContractProductsInner) SetDisableDescriptionNil(b bool)`

 SetDisableDescriptionNil sets the value for DisableDescription to be an explicit nil

### UnsetDisableDescription
`func (o *GetContractResponseContractProductsInner) UnsetDisableDescription()`

UnsetDisableDescription ensures that no value is present for DisableDescription, not even an explicit nil
### GetScheduling

`func (o *GetContractResponseContractProductsInner) GetScheduling() ProductGroupProductsInnerScheduling`

GetScheduling returns the Scheduling field if non-nil, zero value otherwise.

### GetSchedulingOk

`func (o *GetContractResponseContractProductsInner) GetSchedulingOk() (*ProductGroupProductsInnerScheduling, bool)`

GetSchedulingOk returns a tuple with the Scheduling field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetScheduling

`func (o *GetContractResponseContractProductsInner) SetScheduling(v ProductGroupProductsInnerScheduling)`

SetScheduling sets Scheduling field to given value.


### GetPricing

`func (o *GetContractResponseContractProductsInner) GetPricing() ContractPhaseProductAllOfPricing`

GetPricing returns the Pricing field if non-nil, zero value otherwise.

### GetPricingOk

`func (o *GetContractResponseContractProductsInner) GetPricingOk() (*ContractPhaseProductAllOfPricing, bool)`

GetPricingOk returns a tuple with the Pricing field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPricing

`func (o *GetContractResponseContractProductsInner) SetPricing(v ContractPhaseProductAllOfPricing)`

SetPricing sets Pricing field to given value.


### GetCatalogProductId

`func (o *GetContractResponseContractProductsInner) GetCatalogProductId() string`

GetCatalogProductId returns the CatalogProductId field if non-nil, zero value otherwise.

### GetCatalogProductIdOk

`func (o *GetContractResponseContractProductsInner) GetCatalogProductIdOk() (*string, bool)`

GetCatalogProductIdOk returns a tuple with the CatalogProductId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCatalogProductId

`func (o *GetContractResponseContractProductsInner) SetCatalogProductId(v string)`

SetCatalogProductId sets CatalogProductId field to given value.

### HasCatalogProductId

`func (o *GetContractResponseContractProductsInner) HasCatalogProductId() bool`

HasCatalogProductId returns a boolean if a field has been set.

### SetCatalogProductIdNil

`func (o *GetContractResponseContractProductsInner) SetCatalogProductIdNil(b bool)`

 SetCatalogProductIdNil sets the value for CatalogProductId to be an explicit nil

### UnsetCatalogProductId
`func (o *GetContractResponseContractProductsInner) UnsetCatalogProductId()`

UnsetCatalogProductId ensures that no value is present for CatalogProductId, not even an explicit nil
### GetProductErpId

`func (o *GetContractResponseContractProductsInner) GetProductErpId() string`

GetProductErpId returns the ProductErpId field if non-nil, zero value otherwise.

### GetProductErpIdOk

`func (o *GetContractResponseContractProductsInner) GetProductErpIdOk() (*string, bool)`

GetProductErpIdOk returns a tuple with the ProductErpId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetProductErpId

`func (o *GetContractResponseContractProductsInner) SetProductErpId(v string)`

SetProductErpId sets ProductErpId field to given value.

### HasProductErpId

`func (o *GetContractResponseContractProductsInner) HasProductErpId() bool`

HasProductErpId returns a boolean if a field has been set.

### SetProductErpIdNil

`func (o *GetContractResponseContractProductsInner) SetProductErpIdNil(b bool)`

 SetProductErpIdNil sets the value for ProductErpId to be an explicit nil

### UnsetProductErpId
`func (o *GetContractResponseContractProductsInner) UnsetProductErpId()`

UnsetProductErpId ensures that no value is present for ProductErpId, not even an explicit nil
### GetNsClass

`func (o *GetContractResponseContractProductsInner) GetNsClass() string`

GetNsClass returns the NsClass field if non-nil, zero value otherwise.

### GetNsClassOk

`func (o *GetContractResponseContractProductsInner) GetNsClassOk() (*string, bool)`

GetNsClassOk returns a tuple with the NsClass field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetNsClass

`func (o *GetContractResponseContractProductsInner) SetNsClass(v string)`

SetNsClass sets NsClass field to given value.

### HasNsClass

`func (o *GetContractResponseContractProductsInner) HasNsClass() bool`

HasNsClass returns a boolean if a field has been set.

### SetNsClassNil

`func (o *GetContractResponseContractProductsInner) SetNsClassNil(b bool)`

 SetNsClassNil sets the value for NsClass to be an explicit nil

### UnsetNsClass
`func (o *GetContractResponseContractProductsInner) UnsetNsClass()`

UnsetNsClass ensures that no value is present for NsClass, not even an explicit nil
### GetNsClassId

`func (o *GetContractResponseContractProductsInner) GetNsClassId() string`

GetNsClassId returns the NsClassId field if non-nil, zero value otherwise.

### GetNsClassIdOk

`func (o *GetContractResponseContractProductsInner) GetNsClassIdOk() (*string, bool)`

GetNsClassIdOk returns a tuple with the NsClassId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetNsClassId

`func (o *GetContractResponseContractProductsInner) SetNsClassId(v string)`

SetNsClassId sets NsClassId field to given value.

### HasNsClassId

`func (o *GetContractResponseContractProductsInner) HasNsClassId() bool`

HasNsClassId returns a boolean if a field has been set.

### SetNsClassIdNil

`func (o *GetContractResponseContractProductsInner) SetNsClassIdNil(b bool)`

 SetNsClassIdNil sets the value for NsClassId to be an explicit nil

### UnsetNsClassId
`func (o *GetContractResponseContractProductsInner) UnsetNsClassId()`

UnsetNsClassId ensures that no value is present for NsClassId, not even an explicit nil
### GetExternalIntegrations

`func (o *GetContractResponseContractProductsInner) GetExternalIntegrations() []ProductExternalIntegration`

GetExternalIntegrations returns the ExternalIntegrations field if non-nil, zero value otherwise.

### GetExternalIntegrationsOk

`func (o *GetContractResponseContractProductsInner) GetExternalIntegrationsOk() (*[]ProductExternalIntegration, bool)`

GetExternalIntegrationsOk returns a tuple with the ExternalIntegrations field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetExternalIntegrations

`func (o *GetContractResponseContractProductsInner) SetExternalIntegrations(v []ProductExternalIntegration)`

SetExternalIntegrations sets ExternalIntegrations field to given value.

### HasExternalIntegrations

`func (o *GetContractResponseContractProductsInner) HasExternalIntegrations() bool`

HasExternalIntegrations returns a boolean if a field has been set.

### SetExternalIntegrationsNil

`func (o *GetContractResponseContractProductsInner) SetExternalIntegrationsNil(b bool)`

 SetExternalIntegrationsNil sets the value for ExternalIntegrations to be an explicit nil

### UnsetExternalIntegrations
`func (o *GetContractResponseContractProductsInner) UnsetExternalIntegrations()`

UnsetExternalIntegrations ensures that no value is present for ExternalIntegrations, not even an explicit nil
### GetCommitment

`func (o *GetContractResponseContractProductsInner) GetCommitment() ProductGroupProductsInnerCommitment`

GetCommitment returns the Commitment field if non-nil, zero value otherwise.

### GetCommitmentOk

`func (o *GetContractResponseContractProductsInner) GetCommitmentOk() (*ProductGroupProductsInnerCommitment, bool)`

GetCommitmentOk returns a tuple with the Commitment field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCommitment

`func (o *GetContractResponseContractProductsInner) SetCommitment(v ProductGroupProductsInnerCommitment)`

SetCommitment sets Commitment field to given value.

### HasCommitment

`func (o *GetContractResponseContractProductsInner) HasCommitment() bool`

HasCommitment returns a boolean if a field has been set.

### SetCommitmentNil

`func (o *GetContractResponseContractProductsInner) SetCommitmentNil(b bool)`

 SetCommitmentNil sets the value for Commitment to be an explicit nil

### UnsetCommitment
`func (o *GetContractResponseContractProductsInner) UnsetCommitment()`

UnsetCommitment ensures that no value is present for Commitment, not even an explicit nil
### GetPaymentTerm

`func (o *GetContractResponseContractProductsInner) GetPaymentTerm() PaymentTerm`

GetPaymentTerm returns the PaymentTerm field if non-nil, zero value otherwise.

### GetPaymentTermOk

`func (o *GetContractResponseContractProductsInner) GetPaymentTermOk() (*PaymentTerm, bool)`

GetPaymentTermOk returns a tuple with the PaymentTerm field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPaymentTerm

`func (o *GetContractResponseContractProductsInner) SetPaymentTerm(v PaymentTerm)`

SetPaymentTerm sets PaymentTerm field to given value.

### HasPaymentTerm

`func (o *GetContractResponseContractProductsInner) HasPaymentTerm() bool`

HasPaymentTerm returns a boolean if a field has been set.

### SetPaymentTermNil

`func (o *GetContractResponseContractProductsInner) SetPaymentTermNil(b bool)`

 SetPaymentTermNil sets the value for PaymentTerm to be an explicit nil

### UnsetPaymentTerm
`func (o *GetContractResponseContractProductsInner) UnsetPaymentTerm()`

UnsetPaymentTerm ensures that no value is present for PaymentTerm, not even an explicit nil
### GetIsCalendarAligned

`func (o *GetContractResponseContractProductsInner) GetIsCalendarAligned() bool`

GetIsCalendarAligned returns the IsCalendarAligned field if non-nil, zero value otherwise.

### GetIsCalendarAlignedOk

`func (o *GetContractResponseContractProductsInner) GetIsCalendarAlignedOk() (*bool, bool)`

GetIsCalendarAlignedOk returns a tuple with the IsCalendarAligned field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetIsCalendarAligned

`func (o *GetContractResponseContractProductsInner) SetIsCalendarAligned(v bool)`

SetIsCalendarAligned sets IsCalendarAligned field to given value.

### HasIsCalendarAligned

`func (o *GetContractResponseContractProductsInner) HasIsCalendarAligned() bool`

HasIsCalendarAligned returns a boolean if a field has been set.

### GetCloudProviderSettings

`func (o *GetContractResponseContractProductsInner) GetCloudProviderSettings() ProductCloudProviderSettings`

GetCloudProviderSettings returns the CloudProviderSettings field if non-nil, zero value otherwise.

### GetCloudProviderSettingsOk

`func (o *GetContractResponseContractProductsInner) GetCloudProviderSettingsOk() (*ProductCloudProviderSettings, bool)`

GetCloudProviderSettingsOk returns a tuple with the CloudProviderSettings field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCloudProviderSettings

`func (o *GetContractResponseContractProductsInner) SetCloudProviderSettings(v ProductCloudProviderSettings)`

SetCloudProviderSettings sets CloudProviderSettings field to given value.

### HasCloudProviderSettings

`func (o *GetContractResponseContractProductsInner) HasCloudProviderSettings() bool`

HasCloudProviderSettings returns a boolean if a field has been set.

### SetCloudProviderSettingsNil

`func (o *GetContractResponseContractProductsInner) SetCloudProviderSettingsNil(b bool)`

 SetCloudProviderSettingsNil sets the value for CloudProviderSettings to be an explicit nil

### UnsetCloudProviderSettings
`func (o *GetContractResponseContractProductsInner) UnsetCloudProviderSettings()`

UnsetCloudProviderSettings ensures that no value is present for CloudProviderSettings, not even an explicit nil
### GetConsumesCreditProductIds

`func (o *GetContractResponseContractProductsInner) GetConsumesCreditProductIds() []string`

GetConsumesCreditProductIds returns the ConsumesCreditProductIds field if non-nil, zero value otherwise.

### GetConsumesCreditProductIdsOk

`func (o *GetContractResponseContractProductsInner) GetConsumesCreditProductIdsOk() (*[]string, bool)`

GetConsumesCreditProductIdsOk returns a tuple with the ConsumesCreditProductIds field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetConsumesCreditProductIds

`func (o *GetContractResponseContractProductsInner) SetConsumesCreditProductIds(v []string)`

SetConsumesCreditProductIds sets ConsumesCreditProductIds field to given value.

### HasConsumesCreditProductIds

`func (o *GetContractResponseContractProductsInner) HasConsumesCreditProductIds() bool`

HasConsumesCreditProductIds returns a boolean if a field has been set.

### SetConsumesCreditProductIdsNil

`func (o *GetContractResponseContractProductsInner) SetConsumesCreditProductIdsNil(b bool)`

 SetConsumesCreditProductIdsNil sets the value for ConsumesCreditProductIds to be an explicit nil

### UnsetConsumesCreditProductIds
`func (o *GetContractResponseContractProductsInner) UnsetConsumesCreditProductIds()`

UnsetConsumesCreditProductIds ensures that no value is present for ConsumesCreditProductIds, not even an explicit nil

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


