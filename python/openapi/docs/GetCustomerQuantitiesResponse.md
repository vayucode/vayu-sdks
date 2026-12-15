# GetCustomerQuantitiesResponse


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**quantities** | [**List[CustomerQuantity]**](CustomerQuantity.md) | One entry for each product of an active contract of the customer that bills seats measured by a meter. Empty when the customer has none. | 

## Example

```python
from openapi.models.get_customer_quantities_response import GetCustomerQuantitiesResponse

# TODO update the JSON string below
json = "{}"
# create an instance of GetCustomerQuantitiesResponse from a JSON string
get_customer_quantities_response_instance = GetCustomerQuantitiesResponse.from_json(json)
# print the JSON string representation of the object
print(GetCustomerQuantitiesResponse.to_json())

# convert the object into a dict
get_customer_quantities_response_dict = get_customer_quantities_response_instance.to_dict()
# create an instance of GetCustomerQuantitiesResponse from a dict
get_customer_quantities_response_from_dict = GetCustomerQuantitiesResponse.from_dict(get_customer_quantities_response_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


