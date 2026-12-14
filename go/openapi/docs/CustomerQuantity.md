# CustomerQuantity

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ContractId** | **string** | The id of the contract the product is a part of | 
**ContractCrmId** | **NullableString** | The id of the contract in the CRM system, for example the id of the HubSpot deal it was imported from. Currently read from HubSpot only; null for a contract that was not imported from it. | 
**ProductId** | **string** | The id of the product on the contract. Tells apart two products of a contract that have the same name. | 
**ProductName** | **string** | The name of the product in the current phase of the contract, or the name of its pricing when the product has no name | 
**Quantity** | **float32** | The number of seats the current billing period is billed for: the higher of the seats the contract states and the usage of the period so far. The usage is aggregated from the daily measurements with the operator of the meter that measures the product and rounded up. | 
**PeriodStart** | **time.Time** | The start of the current billing period of the product | 
**PeriodEnd** | **time.Time** | The end of the current billing period of the product | 

## Methods

### NewCustomerQuantity

`func NewCustomerQuantity(contractId string, contractCrmId NullableString, productId string, productName string, quantity float32, periodStart time.Time, periodEnd time.Time, ) *CustomerQuantity`

NewCustomerQuantity instantiates a new CustomerQuantity object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewCustomerQuantityWithDefaults

`func NewCustomerQuantityWithDefaults() *CustomerQuantity`

NewCustomerQuantityWithDefaults instantiates a new CustomerQuantity object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetContractId

`func (o *CustomerQuantity) GetContractId() string`

GetContractId returns the ContractId field if non-nil, zero value otherwise.

### GetContractIdOk

`func (o *CustomerQuantity) GetContractIdOk() (*string, bool)`

GetContractIdOk returns a tuple with the ContractId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetContractId

`func (o *CustomerQuantity) SetContractId(v string)`

SetContractId sets ContractId field to given value.


### GetContractCrmId

`func (o *CustomerQuantity) GetContractCrmId() string`

GetContractCrmId returns the ContractCrmId field if non-nil, zero value otherwise.

### GetContractCrmIdOk

`func (o *CustomerQuantity) GetContractCrmIdOk() (*string, bool)`

GetContractCrmIdOk returns a tuple with the ContractCrmId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetContractCrmId

`func (o *CustomerQuantity) SetContractCrmId(v string)`

SetContractCrmId sets ContractCrmId field to given value.


### SetContractCrmIdNil

`func (o *CustomerQuantity) SetContractCrmIdNil(b bool)`

 SetContractCrmIdNil sets the value for ContractCrmId to be an explicit nil

### UnsetContractCrmId
`func (o *CustomerQuantity) UnsetContractCrmId()`

UnsetContractCrmId ensures that no value is present for ContractCrmId, not even an explicit nil
### GetProductId

`func (o *CustomerQuantity) GetProductId() string`

GetProductId returns the ProductId field if non-nil, zero value otherwise.

### GetProductIdOk

`func (o *CustomerQuantity) GetProductIdOk() (*string, bool)`

GetProductIdOk returns a tuple with the ProductId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetProductId

`func (o *CustomerQuantity) SetProductId(v string)`

SetProductId sets ProductId field to given value.


### GetProductName

`func (o *CustomerQuantity) GetProductName() string`

GetProductName returns the ProductName field if non-nil, zero value otherwise.

### GetProductNameOk

`func (o *CustomerQuantity) GetProductNameOk() (*string, bool)`

GetProductNameOk returns a tuple with the ProductName field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetProductName

`func (o *CustomerQuantity) SetProductName(v string)`

SetProductName sets ProductName field to given value.


### GetQuantity

`func (o *CustomerQuantity) GetQuantity() float32`

GetQuantity returns the Quantity field if non-nil, zero value otherwise.

### GetQuantityOk

`func (o *CustomerQuantity) GetQuantityOk() (*float32, bool)`

GetQuantityOk returns a tuple with the Quantity field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetQuantity

`func (o *CustomerQuantity) SetQuantity(v float32)`

SetQuantity sets Quantity field to given value.


### GetPeriodStart

`func (o *CustomerQuantity) GetPeriodStart() time.Time`

GetPeriodStart returns the PeriodStart field if non-nil, zero value otherwise.

### GetPeriodStartOk

`func (o *CustomerQuantity) GetPeriodStartOk() (*time.Time, bool)`

GetPeriodStartOk returns a tuple with the PeriodStart field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPeriodStart

`func (o *CustomerQuantity) SetPeriodStart(v time.Time)`

SetPeriodStart sets PeriodStart field to given value.


### GetPeriodEnd

`func (o *CustomerQuantity) GetPeriodEnd() time.Time`

GetPeriodEnd returns the PeriodEnd field if non-nil, zero value otherwise.

### GetPeriodEndOk

`func (o *CustomerQuantity) GetPeriodEndOk() (*time.Time, bool)`

GetPeriodEndOk returns a tuple with the PeriodEnd field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPeriodEnd

`func (o *CustomerQuantity) SetPeriodEnd(v time.Time)`

SetPeriodEnd sets PeriodEnd field to given value.



[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


