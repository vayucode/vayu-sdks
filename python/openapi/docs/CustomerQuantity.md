# CustomerQuantity


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**contract_id** | **str** | The id of the contract the product is a part of | 
**contract_crm_id** | **str** | The id of the contract in the CRM system, for example the id of the HubSpot deal it was imported from. Currently read from HubSpot only; null for a contract that was not imported from it. | 
**product_id** | **str** | The id of the product on the contract. Tells apart two products of a contract that have the same name. | 
**product_name** | **str** | The name of the product in the current phase of the contract, or the name of its pricing when the product has no name | 
**quantity** | **float** | The number of seats the current billing period is billed for: the higher of the seats the contract states and the usage of the period so far. The usage is aggregated from the daily measurements with the operator of the meter that measures the product and rounded up. | 
**period_start** | **datetime** | The start of the current billing period of the product | 
**period_end** | **datetime** | The end of the current billing period of the product | 

## Example

```python
from openapi.models.customer_quantity import CustomerQuantity

# TODO update the JSON string below
json = "{}"
# create an instance of CustomerQuantity from a JSON string
customer_quantity_instance = CustomerQuantity.from_json(json)
# print the JSON string representation of the object
print(CustomerQuantity.to_json())

# convert the object into a dict
customer_quantity_dict = customer_quantity_instance.to_dict()
# create an instance of CustomerQuantity from a dict
customer_quantity_from_dict = CustomerQuantity.from_dict(customer_quantity_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


