# GetCustomerQuantitiesResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Quantities** | [**[]CustomerQuantity**](CustomerQuantity.md) | One entry for each product of an active contract of the customer that bills seats measured by a meter. Empty when the customer has none. | 

## Methods

### NewGetCustomerQuantitiesResponse

`func NewGetCustomerQuantitiesResponse(quantities []CustomerQuantity, ) *GetCustomerQuantitiesResponse`

NewGetCustomerQuantitiesResponse instantiates a new GetCustomerQuantitiesResponse object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewGetCustomerQuantitiesResponseWithDefaults

`func NewGetCustomerQuantitiesResponseWithDefaults() *GetCustomerQuantitiesResponse`

NewGetCustomerQuantitiesResponseWithDefaults instantiates a new GetCustomerQuantitiesResponse object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetQuantities

`func (o *GetCustomerQuantitiesResponse) GetQuantities() []CustomerQuantity`

GetQuantities returns the Quantities field if non-nil, zero value otherwise.

### GetQuantitiesOk

`func (o *GetCustomerQuantitiesResponse) GetQuantitiesOk() (*[]CustomerQuantity, bool)`

GetQuantitiesOk returns a tuple with the Quantities field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetQuantities

`func (o *GetCustomerQuantitiesResponse) SetQuantities(v []CustomerQuantity)`

SetQuantities sets Quantities field to given value.



[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


