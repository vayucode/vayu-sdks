# ContractPhaseProductAllOfPricing

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** | **string** |  | 
**Price** | **float32** |  | 
**Discount** | Pointer to [**NullableProductGroupProductsInnerPricingOneOfDiscount**](ProductGroupProductsInnerPricingOneOfDiscount.md) |  | [optional] 
**IsCreditPurchase** | Pointer to **bool** | Deprecated. Legacy prepaid-credit marker: sets a fixed Credit product type and prepayment, but does NOT fund a credit pool. For the credit pool system, use the contract-level creditGrants field instead. Defaults to false. | [optional] 
**IssuedSeparately** | Pointer to **bool** | When true, this product is billed on its own invoice instead of being combined with other products in the same contract. Defaults to false. | [optional] 
**Quantity** | Pointer to **int32** | The number of units this term is charged for. When set, &#x60;price&#x60; is the rate per unit and the term is worth price x quantity. Leave unset for a flat fee. | [optional] 
**Installments** | Pointer to **int32** | The number of installments to spread the deduction over | [optional] 
**SubscriptionCadence** | [**NullableProductGroupProductsInnerPricingOneOf3SubscriptionCadence**](ProductGroupProductsInnerPricingOneOf3SubscriptionCadence.md) |  | 
**Seats** | Pointer to **NullableInt32** | The number of seats for this subscription product. | [optional] 
**Tiers** | [**[]ProductGroupProductsInnerPricingOneOf3TiersInner**](ProductGroupProductsInnerPricingOneOf3TiersInner.md) |  | 
**AutoUpgrade** | Pointer to **NullableBool** |  | [optional] 
**Prorate** | Pointer to **NullableBool** |  | [optional] 
**IsRevShare** | Pointer to **NullableBool** |  | [optional] 
**BaseAmount** | Pointer to **NullableFloat32** |  | [optional] 
**UsageReset** | Pointer to **NullableInt32** | Usage reset is represented in months and must be one of: 1, 2, 3, 6, 12 | [optional] 
**ChunkSize** | Pointer to **NullableFloat32** |  | [optional] 
**AmountToDeduct** | **float32** | The fixed amount to deduct | 
**PercentageToDeduct** | **float32** | The percentage to deduct | 

## Methods

### NewContractPhaseProductAllOfPricing

`func NewContractPhaseProductAllOfPricing(type_ string, price float32, subscriptionCadence NullableProductGroupProductsInnerPricingOneOf3SubscriptionCadence, tiers []ProductGroupProductsInnerPricingOneOf3TiersInner, amountToDeduct float32, percentageToDeduct float32, ) *ContractPhaseProductAllOfPricing`

NewContractPhaseProductAllOfPricing instantiates a new ContractPhaseProductAllOfPricing object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewContractPhaseProductAllOfPricingWithDefaults

`func NewContractPhaseProductAllOfPricingWithDefaults() *ContractPhaseProductAllOfPricing`

NewContractPhaseProductAllOfPricingWithDefaults instantiates a new ContractPhaseProductAllOfPricing object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetType

`func (o *ContractPhaseProductAllOfPricing) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *ContractPhaseProductAllOfPricing) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *ContractPhaseProductAllOfPricing) SetType(v string)`

SetType sets Type field to given value.


### GetPrice

`func (o *ContractPhaseProductAllOfPricing) GetPrice() float32`

GetPrice returns the Price field if non-nil, zero value otherwise.

### GetPriceOk

`func (o *ContractPhaseProductAllOfPricing) GetPriceOk() (*float32, bool)`

GetPriceOk returns a tuple with the Price field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPrice

`func (o *ContractPhaseProductAllOfPricing) SetPrice(v float32)`

SetPrice sets Price field to given value.


### GetDiscount

`func (o *ContractPhaseProductAllOfPricing) GetDiscount() ProductGroupProductsInnerPricingOneOfDiscount`

GetDiscount returns the Discount field if non-nil, zero value otherwise.

### GetDiscountOk

`func (o *ContractPhaseProductAllOfPricing) GetDiscountOk() (*ProductGroupProductsInnerPricingOneOfDiscount, bool)`

GetDiscountOk returns a tuple with the Discount field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDiscount

`func (o *ContractPhaseProductAllOfPricing) SetDiscount(v ProductGroupProductsInnerPricingOneOfDiscount)`

SetDiscount sets Discount field to given value.

### HasDiscount

`func (o *ContractPhaseProductAllOfPricing) HasDiscount() bool`

HasDiscount returns a boolean if a field has been set.

### SetDiscountNil

`func (o *ContractPhaseProductAllOfPricing) SetDiscountNil(b bool)`

 SetDiscountNil sets the value for Discount to be an explicit nil

### UnsetDiscount
`func (o *ContractPhaseProductAllOfPricing) UnsetDiscount()`

UnsetDiscount ensures that no value is present for Discount, not even an explicit nil
### GetIsCreditPurchase

`func (o *ContractPhaseProductAllOfPricing) GetIsCreditPurchase() bool`

GetIsCreditPurchase returns the IsCreditPurchase field if non-nil, zero value otherwise.

### GetIsCreditPurchaseOk

`func (o *ContractPhaseProductAllOfPricing) GetIsCreditPurchaseOk() (*bool, bool)`

GetIsCreditPurchaseOk returns a tuple with the IsCreditPurchase field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetIsCreditPurchase

`func (o *ContractPhaseProductAllOfPricing) SetIsCreditPurchase(v bool)`

SetIsCreditPurchase sets IsCreditPurchase field to given value.

### HasIsCreditPurchase

`func (o *ContractPhaseProductAllOfPricing) HasIsCreditPurchase() bool`

HasIsCreditPurchase returns a boolean if a field has been set.

### GetIssuedSeparately

`func (o *ContractPhaseProductAllOfPricing) GetIssuedSeparately() bool`

GetIssuedSeparately returns the IssuedSeparately field if non-nil, zero value otherwise.

### GetIssuedSeparatelyOk

`func (o *ContractPhaseProductAllOfPricing) GetIssuedSeparatelyOk() (*bool, bool)`

GetIssuedSeparatelyOk returns a tuple with the IssuedSeparately field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetIssuedSeparately

`func (o *ContractPhaseProductAllOfPricing) SetIssuedSeparately(v bool)`

SetIssuedSeparately sets IssuedSeparately field to given value.

### HasIssuedSeparately

`func (o *ContractPhaseProductAllOfPricing) HasIssuedSeparately() bool`

HasIssuedSeparately returns a boolean if a field has been set.

### GetQuantity

`func (o *ContractPhaseProductAllOfPricing) GetQuantity() int32`

GetQuantity returns the Quantity field if non-nil, zero value otherwise.

### GetQuantityOk

`func (o *ContractPhaseProductAllOfPricing) GetQuantityOk() (*int32, bool)`

GetQuantityOk returns a tuple with the Quantity field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetQuantity

`func (o *ContractPhaseProductAllOfPricing) SetQuantity(v int32)`

SetQuantity sets Quantity field to given value.

### HasQuantity

`func (o *ContractPhaseProductAllOfPricing) HasQuantity() bool`

HasQuantity returns a boolean if a field has been set.

### GetInstallments

`func (o *ContractPhaseProductAllOfPricing) GetInstallments() int32`

GetInstallments returns the Installments field if non-nil, zero value otherwise.

### GetInstallmentsOk

`func (o *ContractPhaseProductAllOfPricing) GetInstallmentsOk() (*int32, bool)`

GetInstallmentsOk returns a tuple with the Installments field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetInstallments

`func (o *ContractPhaseProductAllOfPricing) SetInstallments(v int32)`

SetInstallments sets Installments field to given value.

### HasInstallments

`func (o *ContractPhaseProductAllOfPricing) HasInstallments() bool`

HasInstallments returns a boolean if a field has been set.

### GetSubscriptionCadence

`func (o *ContractPhaseProductAllOfPricing) GetSubscriptionCadence() ProductGroupProductsInnerPricingOneOf3SubscriptionCadence`

GetSubscriptionCadence returns the SubscriptionCadence field if non-nil, zero value otherwise.

### GetSubscriptionCadenceOk

`func (o *ContractPhaseProductAllOfPricing) GetSubscriptionCadenceOk() (*ProductGroupProductsInnerPricingOneOf3SubscriptionCadence, bool)`

GetSubscriptionCadenceOk returns a tuple with the SubscriptionCadence field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSubscriptionCadence

`func (o *ContractPhaseProductAllOfPricing) SetSubscriptionCadence(v ProductGroupProductsInnerPricingOneOf3SubscriptionCadence)`

SetSubscriptionCadence sets SubscriptionCadence field to given value.


### SetSubscriptionCadenceNil

`func (o *ContractPhaseProductAllOfPricing) SetSubscriptionCadenceNil(b bool)`

 SetSubscriptionCadenceNil sets the value for SubscriptionCadence to be an explicit nil

### UnsetSubscriptionCadence
`func (o *ContractPhaseProductAllOfPricing) UnsetSubscriptionCadence()`

UnsetSubscriptionCadence ensures that no value is present for SubscriptionCadence, not even an explicit nil
### GetSeats

`func (o *ContractPhaseProductAllOfPricing) GetSeats() int32`

GetSeats returns the Seats field if non-nil, zero value otherwise.

### GetSeatsOk

`func (o *ContractPhaseProductAllOfPricing) GetSeatsOk() (*int32, bool)`

GetSeatsOk returns a tuple with the Seats field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSeats

`func (o *ContractPhaseProductAllOfPricing) SetSeats(v int32)`

SetSeats sets Seats field to given value.

### HasSeats

`func (o *ContractPhaseProductAllOfPricing) HasSeats() bool`

HasSeats returns a boolean if a field has been set.

### SetSeatsNil

`func (o *ContractPhaseProductAllOfPricing) SetSeatsNil(b bool)`

 SetSeatsNil sets the value for Seats to be an explicit nil

### UnsetSeats
`func (o *ContractPhaseProductAllOfPricing) UnsetSeats()`

UnsetSeats ensures that no value is present for Seats, not even an explicit nil
### GetTiers

`func (o *ContractPhaseProductAllOfPricing) GetTiers() []ProductGroupProductsInnerPricingOneOf3TiersInner`

GetTiers returns the Tiers field if non-nil, zero value otherwise.

### GetTiersOk

`func (o *ContractPhaseProductAllOfPricing) GetTiersOk() (*[]ProductGroupProductsInnerPricingOneOf3TiersInner, bool)`

GetTiersOk returns a tuple with the Tiers field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTiers

`func (o *ContractPhaseProductAllOfPricing) SetTiers(v []ProductGroupProductsInnerPricingOneOf3TiersInner)`

SetTiers sets Tiers field to given value.


### GetAutoUpgrade

`func (o *ContractPhaseProductAllOfPricing) GetAutoUpgrade() bool`

GetAutoUpgrade returns the AutoUpgrade field if non-nil, zero value otherwise.

### GetAutoUpgradeOk

`func (o *ContractPhaseProductAllOfPricing) GetAutoUpgradeOk() (*bool, bool)`

GetAutoUpgradeOk returns a tuple with the AutoUpgrade field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAutoUpgrade

`func (o *ContractPhaseProductAllOfPricing) SetAutoUpgrade(v bool)`

SetAutoUpgrade sets AutoUpgrade field to given value.

### HasAutoUpgrade

`func (o *ContractPhaseProductAllOfPricing) HasAutoUpgrade() bool`

HasAutoUpgrade returns a boolean if a field has been set.

### SetAutoUpgradeNil

`func (o *ContractPhaseProductAllOfPricing) SetAutoUpgradeNil(b bool)`

 SetAutoUpgradeNil sets the value for AutoUpgrade to be an explicit nil

### UnsetAutoUpgrade
`func (o *ContractPhaseProductAllOfPricing) UnsetAutoUpgrade()`

UnsetAutoUpgrade ensures that no value is present for AutoUpgrade, not even an explicit nil
### GetProrate

`func (o *ContractPhaseProductAllOfPricing) GetProrate() bool`

GetProrate returns the Prorate field if non-nil, zero value otherwise.

### GetProrateOk

`func (o *ContractPhaseProductAllOfPricing) GetProrateOk() (*bool, bool)`

GetProrateOk returns a tuple with the Prorate field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetProrate

`func (o *ContractPhaseProductAllOfPricing) SetProrate(v bool)`

SetProrate sets Prorate field to given value.

### HasProrate

`func (o *ContractPhaseProductAllOfPricing) HasProrate() bool`

HasProrate returns a boolean if a field has been set.

### SetProrateNil

`func (o *ContractPhaseProductAllOfPricing) SetProrateNil(b bool)`

 SetProrateNil sets the value for Prorate to be an explicit nil

### UnsetProrate
`func (o *ContractPhaseProductAllOfPricing) UnsetProrate()`

UnsetProrate ensures that no value is present for Prorate, not even an explicit nil
### GetIsRevShare

`func (o *ContractPhaseProductAllOfPricing) GetIsRevShare() bool`

GetIsRevShare returns the IsRevShare field if non-nil, zero value otherwise.

### GetIsRevShareOk

`func (o *ContractPhaseProductAllOfPricing) GetIsRevShareOk() (*bool, bool)`

GetIsRevShareOk returns a tuple with the IsRevShare field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetIsRevShare

`func (o *ContractPhaseProductAllOfPricing) SetIsRevShare(v bool)`

SetIsRevShare sets IsRevShare field to given value.

### HasIsRevShare

`func (o *ContractPhaseProductAllOfPricing) HasIsRevShare() bool`

HasIsRevShare returns a boolean if a field has been set.

### SetIsRevShareNil

`func (o *ContractPhaseProductAllOfPricing) SetIsRevShareNil(b bool)`

 SetIsRevShareNil sets the value for IsRevShare to be an explicit nil

### UnsetIsRevShare
`func (o *ContractPhaseProductAllOfPricing) UnsetIsRevShare()`

UnsetIsRevShare ensures that no value is present for IsRevShare, not even an explicit nil
### GetBaseAmount

`func (o *ContractPhaseProductAllOfPricing) GetBaseAmount() float32`

GetBaseAmount returns the BaseAmount field if non-nil, zero value otherwise.

### GetBaseAmountOk

`func (o *ContractPhaseProductAllOfPricing) GetBaseAmountOk() (*float32, bool)`

GetBaseAmountOk returns a tuple with the BaseAmount field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetBaseAmount

`func (o *ContractPhaseProductAllOfPricing) SetBaseAmount(v float32)`

SetBaseAmount sets BaseAmount field to given value.

### HasBaseAmount

`func (o *ContractPhaseProductAllOfPricing) HasBaseAmount() bool`

HasBaseAmount returns a boolean if a field has been set.

### SetBaseAmountNil

`func (o *ContractPhaseProductAllOfPricing) SetBaseAmountNil(b bool)`

 SetBaseAmountNil sets the value for BaseAmount to be an explicit nil

### UnsetBaseAmount
`func (o *ContractPhaseProductAllOfPricing) UnsetBaseAmount()`

UnsetBaseAmount ensures that no value is present for BaseAmount, not even an explicit nil
### GetUsageReset

`func (o *ContractPhaseProductAllOfPricing) GetUsageReset() int32`

GetUsageReset returns the UsageReset field if non-nil, zero value otherwise.

### GetUsageResetOk

`func (o *ContractPhaseProductAllOfPricing) GetUsageResetOk() (*int32, bool)`

GetUsageResetOk returns a tuple with the UsageReset field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetUsageReset

`func (o *ContractPhaseProductAllOfPricing) SetUsageReset(v int32)`

SetUsageReset sets UsageReset field to given value.

### HasUsageReset

`func (o *ContractPhaseProductAllOfPricing) HasUsageReset() bool`

HasUsageReset returns a boolean if a field has been set.

### SetUsageResetNil

`func (o *ContractPhaseProductAllOfPricing) SetUsageResetNil(b bool)`

 SetUsageResetNil sets the value for UsageReset to be an explicit nil

### UnsetUsageReset
`func (o *ContractPhaseProductAllOfPricing) UnsetUsageReset()`

UnsetUsageReset ensures that no value is present for UsageReset, not even an explicit nil
### GetChunkSize

`func (o *ContractPhaseProductAllOfPricing) GetChunkSize() float32`

GetChunkSize returns the ChunkSize field if non-nil, zero value otherwise.

### GetChunkSizeOk

`func (o *ContractPhaseProductAllOfPricing) GetChunkSizeOk() (*float32, bool)`

GetChunkSizeOk returns a tuple with the ChunkSize field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetChunkSize

`func (o *ContractPhaseProductAllOfPricing) SetChunkSize(v float32)`

SetChunkSize sets ChunkSize field to given value.

### HasChunkSize

`func (o *ContractPhaseProductAllOfPricing) HasChunkSize() bool`

HasChunkSize returns a boolean if a field has been set.

### SetChunkSizeNil

`func (o *ContractPhaseProductAllOfPricing) SetChunkSizeNil(b bool)`

 SetChunkSizeNil sets the value for ChunkSize to be an explicit nil

### UnsetChunkSize
`func (o *ContractPhaseProductAllOfPricing) UnsetChunkSize()`

UnsetChunkSize ensures that no value is present for ChunkSize, not even an explicit nil
### GetAmountToDeduct

`func (o *ContractPhaseProductAllOfPricing) GetAmountToDeduct() float32`

GetAmountToDeduct returns the AmountToDeduct field if non-nil, zero value otherwise.

### GetAmountToDeductOk

`func (o *ContractPhaseProductAllOfPricing) GetAmountToDeductOk() (*float32, bool)`

GetAmountToDeductOk returns a tuple with the AmountToDeduct field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAmountToDeduct

`func (o *ContractPhaseProductAllOfPricing) SetAmountToDeduct(v float32)`

SetAmountToDeduct sets AmountToDeduct field to given value.


### GetPercentageToDeduct

`func (o *ContractPhaseProductAllOfPricing) GetPercentageToDeduct() float32`

GetPercentageToDeduct returns the PercentageToDeduct field if non-nil, zero value otherwise.

### GetPercentageToDeductOk

`func (o *ContractPhaseProductAllOfPricing) GetPercentageToDeductOk() (*float32, bool)`

GetPercentageToDeductOk returns a tuple with the PercentageToDeduct field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPercentageToDeduct

`func (o *ContractPhaseProductAllOfPricing) SetPercentageToDeduct(v float32)`

SetPercentageToDeduct sets PercentageToDeduct field to given value.



[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


