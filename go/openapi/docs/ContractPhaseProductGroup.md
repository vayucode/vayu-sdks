# ContractPhaseProductGroup

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**DisplayName** | **string** | The display name of the product | 
**Description** | Pointer to **NullableString** | The description of the product | [optional] 
**ProductErpId** | Pointer to **NullableString** | The id of the product in NetSuite ERP | [optional] 
**NsClass** | Pointer to **NullableString** | The class of the product in NetSuite ERP | [optional] 
**NsClassId** | Pointer to **NullableString** | The id of the class of the product in NetSuite ERP | [optional] 
**Products** | [**[]ProductGroupProductsInner**](ProductGroupProductsInner.md) | The usage-priced (PER_UNIT or TIERED) products that the product group is associated with. A fixed-priced product cannot be a member of a group; list it under products instead. | 
**BaseAmount** | Pointer to **NullableFloat32** | The base amount for the customer to pay even if the amount based on usage is lower | [optional] 
**Commitment** | Pointer to [**NullableProductGroupCommitment**](ProductGroupCommitment.md) |  | [optional] 
**IsCalendarAligned** | Pointer to **bool** | Whether the invoicing period should be calendar aligned. If not provided, it will default to false. ONE_TIME and COMMERCIAL_TERMS pricing models cannot be calendar aligned. | [optional] 
**ProductId** | **string** | The id of the contract product. It stays the same across the phases of a contract. | 

## Methods

### NewContractPhaseProductGroup

`func NewContractPhaseProductGroup(displayName string, products []ProductGroupProductsInner, productId string, ) *ContractPhaseProductGroup`

NewContractPhaseProductGroup instantiates a new ContractPhaseProductGroup object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewContractPhaseProductGroupWithDefaults

`func NewContractPhaseProductGroupWithDefaults() *ContractPhaseProductGroup`

NewContractPhaseProductGroupWithDefaults instantiates a new ContractPhaseProductGroup object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetDisplayName

`func (o *ContractPhaseProductGroup) GetDisplayName() string`

GetDisplayName returns the DisplayName field if non-nil, zero value otherwise.

### GetDisplayNameOk

`func (o *ContractPhaseProductGroup) GetDisplayNameOk() (*string, bool)`

GetDisplayNameOk returns a tuple with the DisplayName field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDisplayName

`func (o *ContractPhaseProductGroup) SetDisplayName(v string)`

SetDisplayName sets DisplayName field to given value.


### GetDescription

`func (o *ContractPhaseProductGroup) GetDescription() string`

GetDescription returns the Description field if non-nil, zero value otherwise.

### GetDescriptionOk

`func (o *ContractPhaseProductGroup) GetDescriptionOk() (*string, bool)`

GetDescriptionOk returns a tuple with the Description field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDescription

`func (o *ContractPhaseProductGroup) SetDescription(v string)`

SetDescription sets Description field to given value.

### HasDescription

`func (o *ContractPhaseProductGroup) HasDescription() bool`

HasDescription returns a boolean if a field has been set.

### SetDescriptionNil

`func (o *ContractPhaseProductGroup) SetDescriptionNil(b bool)`

 SetDescriptionNil sets the value for Description to be an explicit nil

### UnsetDescription
`func (o *ContractPhaseProductGroup) UnsetDescription()`

UnsetDescription ensures that no value is present for Description, not even an explicit nil
### GetProductErpId

`func (o *ContractPhaseProductGroup) GetProductErpId() string`

GetProductErpId returns the ProductErpId field if non-nil, zero value otherwise.

### GetProductErpIdOk

`func (o *ContractPhaseProductGroup) GetProductErpIdOk() (*string, bool)`

GetProductErpIdOk returns a tuple with the ProductErpId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetProductErpId

`func (o *ContractPhaseProductGroup) SetProductErpId(v string)`

SetProductErpId sets ProductErpId field to given value.

### HasProductErpId

`func (o *ContractPhaseProductGroup) HasProductErpId() bool`

HasProductErpId returns a boolean if a field has been set.

### SetProductErpIdNil

`func (o *ContractPhaseProductGroup) SetProductErpIdNil(b bool)`

 SetProductErpIdNil sets the value for ProductErpId to be an explicit nil

### UnsetProductErpId
`func (o *ContractPhaseProductGroup) UnsetProductErpId()`

UnsetProductErpId ensures that no value is present for ProductErpId, not even an explicit nil
### GetNsClass

`func (o *ContractPhaseProductGroup) GetNsClass() string`

GetNsClass returns the NsClass field if non-nil, zero value otherwise.

### GetNsClassOk

`func (o *ContractPhaseProductGroup) GetNsClassOk() (*string, bool)`

GetNsClassOk returns a tuple with the NsClass field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetNsClass

`func (o *ContractPhaseProductGroup) SetNsClass(v string)`

SetNsClass sets NsClass field to given value.

### HasNsClass

`func (o *ContractPhaseProductGroup) HasNsClass() bool`

HasNsClass returns a boolean if a field has been set.

### SetNsClassNil

`func (o *ContractPhaseProductGroup) SetNsClassNil(b bool)`

 SetNsClassNil sets the value for NsClass to be an explicit nil

### UnsetNsClass
`func (o *ContractPhaseProductGroup) UnsetNsClass()`

UnsetNsClass ensures that no value is present for NsClass, not even an explicit nil
### GetNsClassId

`func (o *ContractPhaseProductGroup) GetNsClassId() string`

GetNsClassId returns the NsClassId field if non-nil, zero value otherwise.

### GetNsClassIdOk

`func (o *ContractPhaseProductGroup) GetNsClassIdOk() (*string, bool)`

GetNsClassIdOk returns a tuple with the NsClassId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetNsClassId

`func (o *ContractPhaseProductGroup) SetNsClassId(v string)`

SetNsClassId sets NsClassId field to given value.

### HasNsClassId

`func (o *ContractPhaseProductGroup) HasNsClassId() bool`

HasNsClassId returns a boolean if a field has been set.

### SetNsClassIdNil

`func (o *ContractPhaseProductGroup) SetNsClassIdNil(b bool)`

 SetNsClassIdNil sets the value for NsClassId to be an explicit nil

### UnsetNsClassId
`func (o *ContractPhaseProductGroup) UnsetNsClassId()`

UnsetNsClassId ensures that no value is present for NsClassId, not even an explicit nil
### GetProducts

`func (o *ContractPhaseProductGroup) GetProducts() []ProductGroupProductsInner`

GetProducts returns the Products field if non-nil, zero value otherwise.

### GetProductsOk

`func (o *ContractPhaseProductGroup) GetProductsOk() (*[]ProductGroupProductsInner, bool)`

GetProductsOk returns a tuple with the Products field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetProducts

`func (o *ContractPhaseProductGroup) SetProducts(v []ProductGroupProductsInner)`

SetProducts sets Products field to given value.


### GetBaseAmount

`func (o *ContractPhaseProductGroup) GetBaseAmount() float32`

GetBaseAmount returns the BaseAmount field if non-nil, zero value otherwise.

### GetBaseAmountOk

`func (o *ContractPhaseProductGroup) GetBaseAmountOk() (*float32, bool)`

GetBaseAmountOk returns a tuple with the BaseAmount field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetBaseAmount

`func (o *ContractPhaseProductGroup) SetBaseAmount(v float32)`

SetBaseAmount sets BaseAmount field to given value.

### HasBaseAmount

`func (o *ContractPhaseProductGroup) HasBaseAmount() bool`

HasBaseAmount returns a boolean if a field has been set.

### SetBaseAmountNil

`func (o *ContractPhaseProductGroup) SetBaseAmountNil(b bool)`

 SetBaseAmountNil sets the value for BaseAmount to be an explicit nil

### UnsetBaseAmount
`func (o *ContractPhaseProductGroup) UnsetBaseAmount()`

UnsetBaseAmount ensures that no value is present for BaseAmount, not even an explicit nil
### GetCommitment

`func (o *ContractPhaseProductGroup) GetCommitment() ProductGroupCommitment`

GetCommitment returns the Commitment field if non-nil, zero value otherwise.

### GetCommitmentOk

`func (o *ContractPhaseProductGroup) GetCommitmentOk() (*ProductGroupCommitment, bool)`

GetCommitmentOk returns a tuple with the Commitment field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCommitment

`func (o *ContractPhaseProductGroup) SetCommitment(v ProductGroupCommitment)`

SetCommitment sets Commitment field to given value.

### HasCommitment

`func (o *ContractPhaseProductGroup) HasCommitment() bool`

HasCommitment returns a boolean if a field has been set.

### SetCommitmentNil

`func (o *ContractPhaseProductGroup) SetCommitmentNil(b bool)`

 SetCommitmentNil sets the value for Commitment to be an explicit nil

### UnsetCommitment
`func (o *ContractPhaseProductGroup) UnsetCommitment()`

UnsetCommitment ensures that no value is present for Commitment, not even an explicit nil
### GetIsCalendarAligned

`func (o *ContractPhaseProductGroup) GetIsCalendarAligned() bool`

GetIsCalendarAligned returns the IsCalendarAligned field if non-nil, zero value otherwise.

### GetIsCalendarAlignedOk

`func (o *ContractPhaseProductGroup) GetIsCalendarAlignedOk() (*bool, bool)`

GetIsCalendarAlignedOk returns a tuple with the IsCalendarAligned field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetIsCalendarAligned

`func (o *ContractPhaseProductGroup) SetIsCalendarAligned(v bool)`

SetIsCalendarAligned sets IsCalendarAligned field to given value.

### HasIsCalendarAligned

`func (o *ContractPhaseProductGroup) HasIsCalendarAligned() bool`

HasIsCalendarAligned returns a boolean if a field has been set.

### GetProductId

`func (o *ContractPhaseProductGroup) GetProductId() string`

GetProductId returns the ProductId field if non-nil, zero value otherwise.

### GetProductIdOk

`func (o *ContractPhaseProductGroup) GetProductIdOk() (*string, bool)`

GetProductIdOk returns a tuple with the ProductId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetProductId

`func (o *ContractPhaseProductGroup) SetProductId(v string)`

SetProductId sets ProductId field to given value.



[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


