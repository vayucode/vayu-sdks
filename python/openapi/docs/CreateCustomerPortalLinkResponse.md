# CreateCustomerPortalLinkResponse


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**url** | **str** | The customer portal link. It opens the customer portal without a login. The link is stable: repeated calls return the same link, and a new link is returned only after the previous one was revoked. | 

## Example

```python
from openapi.models.create_customer_portal_link_response import CreateCustomerPortalLinkResponse

# TODO update the JSON string below
json = "{}"
# create an instance of CreateCustomerPortalLinkResponse from a JSON string
create_customer_portal_link_response_instance = CreateCustomerPortalLinkResponse.from_json(json)
# print the JSON string representation of the object
print(CreateCustomerPortalLinkResponse.to_json())

# convert the object into a dict
create_customer_portal_link_response_dict = create_customer_portal_link_response_instance.to_dict()
# create an instance of CreateCustomerPortalLinkResponse from a dict
create_customer_portal_link_response_from_dict = CreateCustomerPortalLinkResponse.from_dict(create_customer_portal_link_response_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


