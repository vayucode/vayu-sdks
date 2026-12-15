# CreateCustomerPortalLinkResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Url** | **string** | The customer portal link. It opens the customer portal without a login. The link is stable: repeated calls return the same link, and a new link is returned only after the previous one was revoked. | 

## Methods

### NewCreateCustomerPortalLinkResponse

`func NewCreateCustomerPortalLinkResponse(url string, ) *CreateCustomerPortalLinkResponse`

NewCreateCustomerPortalLinkResponse instantiates a new CreateCustomerPortalLinkResponse object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewCreateCustomerPortalLinkResponseWithDefaults

`func NewCreateCustomerPortalLinkResponseWithDefaults() *CreateCustomerPortalLinkResponse`

NewCreateCustomerPortalLinkResponseWithDefaults instantiates a new CreateCustomerPortalLinkResponse object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetUrl

`func (o *CreateCustomerPortalLinkResponse) GetUrl() string`

GetUrl returns the Url field if non-nil, zero value otherwise.

### GetUrlOk

`func (o *CreateCustomerPortalLinkResponse) GetUrlOk() (*string, bool)`

GetUrlOk returns a tuple with the Url field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetUrl

`func (o *CreateCustomerPortalLinkResponse) SetUrl(v string)`

SetUrl sets Url field to given value.



[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


