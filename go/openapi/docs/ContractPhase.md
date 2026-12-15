# ContractPhase

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **NullableString** | The id of the phase. Null for the initial phase, which starts with the contract. | 
**Name** | **NullableString** | The name of the phase. Null for the initial phase and for phases without a name. | 
**Label** | [**NullablePhaseType**](PhaseType.md) |  | 
**StartDate** | **time.Time** | The date the terms of the phase take effect | 
**EndDate** | Pointer to **NullableTime** | The last moment the terms of the phase apply: right before the next phase starts, or the end date of the contract for the last phase | [optional] 
**IsCurrent** | **bool** | Whether the phase is the one in effect now | 
**Products** | [**[]ContractPhaseProduct**](ContractPhaseProduct.md) | The products of the contract as they stand in this phase | 
**ProductGroups** | [**[]ContractPhaseProductGroup**](ContractPhaseProductGroup.md) | The product groups of the contract as they stand in this phase | 

## Methods

### NewContractPhase

`func NewContractPhase(id NullableString, name NullableString, label NullablePhaseType, startDate time.Time, isCurrent bool, products []ContractPhaseProduct, productGroups []ContractPhaseProductGroup, ) *ContractPhase`

NewContractPhase instantiates a new ContractPhase object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewContractPhaseWithDefaults

`func NewContractPhaseWithDefaults() *ContractPhase`

NewContractPhaseWithDefaults instantiates a new ContractPhase object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *ContractPhase) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *ContractPhase) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *ContractPhase) SetId(v string)`

SetId sets Id field to given value.


### SetIdNil

`func (o *ContractPhase) SetIdNil(b bool)`

 SetIdNil sets the value for Id to be an explicit nil

### UnsetId
`func (o *ContractPhase) UnsetId()`

UnsetId ensures that no value is present for Id, not even an explicit nil
### GetName

`func (o *ContractPhase) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *ContractPhase) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *ContractPhase) SetName(v string)`

SetName sets Name field to given value.


### SetNameNil

`func (o *ContractPhase) SetNameNil(b bool)`

 SetNameNil sets the value for Name to be an explicit nil

### UnsetName
`func (o *ContractPhase) UnsetName()`

UnsetName ensures that no value is present for Name, not even an explicit nil
### GetLabel

`func (o *ContractPhase) GetLabel() PhaseType`

GetLabel returns the Label field if non-nil, zero value otherwise.

### GetLabelOk

`func (o *ContractPhase) GetLabelOk() (*PhaseType, bool)`

GetLabelOk returns a tuple with the Label field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetLabel

`func (o *ContractPhase) SetLabel(v PhaseType)`

SetLabel sets Label field to given value.


### SetLabelNil

`func (o *ContractPhase) SetLabelNil(b bool)`

 SetLabelNil sets the value for Label to be an explicit nil

### UnsetLabel
`func (o *ContractPhase) UnsetLabel()`

UnsetLabel ensures that no value is present for Label, not even an explicit nil
### GetStartDate

`func (o *ContractPhase) GetStartDate() time.Time`

GetStartDate returns the StartDate field if non-nil, zero value otherwise.

### GetStartDateOk

`func (o *ContractPhase) GetStartDateOk() (*time.Time, bool)`

GetStartDateOk returns a tuple with the StartDate field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStartDate

`func (o *ContractPhase) SetStartDate(v time.Time)`

SetStartDate sets StartDate field to given value.


### GetEndDate

`func (o *ContractPhase) GetEndDate() time.Time`

GetEndDate returns the EndDate field if non-nil, zero value otherwise.

### GetEndDateOk

`func (o *ContractPhase) GetEndDateOk() (*time.Time, bool)`

GetEndDateOk returns a tuple with the EndDate field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetEndDate

`func (o *ContractPhase) SetEndDate(v time.Time)`

SetEndDate sets EndDate field to given value.

### HasEndDate

`func (o *ContractPhase) HasEndDate() bool`

HasEndDate returns a boolean if a field has been set.

### SetEndDateNil

`func (o *ContractPhase) SetEndDateNil(b bool)`

 SetEndDateNil sets the value for EndDate to be an explicit nil

### UnsetEndDate
`func (o *ContractPhase) UnsetEndDate()`

UnsetEndDate ensures that no value is present for EndDate, not even an explicit nil
### GetIsCurrent

`func (o *ContractPhase) GetIsCurrent() bool`

GetIsCurrent returns the IsCurrent field if non-nil, zero value otherwise.

### GetIsCurrentOk

`func (o *ContractPhase) GetIsCurrentOk() (*bool, bool)`

GetIsCurrentOk returns a tuple with the IsCurrent field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetIsCurrent

`func (o *ContractPhase) SetIsCurrent(v bool)`

SetIsCurrent sets IsCurrent field to given value.


### GetProducts

`func (o *ContractPhase) GetProducts() []ContractPhaseProduct`

GetProducts returns the Products field if non-nil, zero value otherwise.

### GetProductsOk

`func (o *ContractPhase) GetProductsOk() (*[]ContractPhaseProduct, bool)`

GetProductsOk returns a tuple with the Products field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetProducts

`func (o *ContractPhase) SetProducts(v []ContractPhaseProduct)`

SetProducts sets Products field to given value.


### GetProductGroups

`func (o *ContractPhase) GetProductGroups() []ContractPhaseProductGroup`

GetProductGroups returns the ProductGroups field if non-nil, zero value otherwise.

### GetProductGroupsOk

`func (o *ContractPhase) GetProductGroupsOk() (*[]ContractPhaseProductGroup, bool)`

GetProductGroupsOk returns a tuple with the ProductGroups field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetProductGroups

`func (o *ContractPhase) SetProductGroups(v []ContractPhaseProductGroup)`

SetProductGroups sets ProductGroups field to given value.



[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


