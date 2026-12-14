# ContractPhaseProductAllOfPricing

The pricing of the product

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** | **str** |  | 
**price** | **float** |  | 
**discount** | [**ProductGroupProductsInnerPricingOneOfDiscount**](ProductGroupProductsInnerPricingOneOfDiscount.md) |  | [optional] 
**is_credit_purchase** | **bool** | Deprecated. Legacy prepaid-credit marker: sets a fixed Credit product type and prepayment, but does NOT fund a credit pool. For the credit pool system, use the contract-level creditGrants field instead. Defaults to false. | [optional] 
**issued_separately** | **bool** | When true, this product is billed on its own invoice instead of being combined with other products in the same contract. Defaults to false. | [optional] 
**quantity** | **int** | The number of units this term is charged for. When set, &#x60;price&#x60; is the rate per unit and the term is worth price x quantity. Leave unset for a flat fee. | [optional] 
**installments** | **int** | The number of installments to spread the deduction over | [optional] 
**subscription_cadence** | [**ProductGroupProductsInnerPricingOneOf3SubscriptionCadence**](ProductGroupProductsInnerPricingOneOf3SubscriptionCadence.md) |  | 
**seats** | **int** | The number of seats for this subscription product. | [optional] 
**tiers** | [**List[ProductGroupProductsInnerPricingOneOf3TiersInner]**](ProductGroupProductsInnerPricingOneOf3TiersInner.md) |  | 
**auto_upgrade** | **bool** |  | [optional] 
**prorate** | **bool** |  | [optional] 
**is_rev_share** | **bool** |  | [optional] 
**base_amount** | **float** |  | [optional] 
**usage_reset** | **int** | Usage reset is represented in months and must be one of: 1, 2, 3, 6, 12 | [optional] 
**chunk_size** | **float** |  | [optional] 
**amount_to_deduct** | **float** | The fixed amount to deduct | 
**percentage_to_deduct** | **float** | The percentage to deduct | 

## Example

```python
from openapi.models.contract_phase_product_all_of_pricing import ContractPhaseProductAllOfPricing

# TODO update the JSON string below
json = "{}"
# create an instance of ContractPhaseProductAllOfPricing from a JSON string
contract_phase_product_all_of_pricing_instance = ContractPhaseProductAllOfPricing.from_json(json)
# print the JSON string representation of the object
print(ContractPhaseProductAllOfPricing.to_json())

# convert the object into a dict
contract_phase_product_all_of_pricing_dict = contract_phase_product_all_of_pricing_instance.to_dict()
# create an instance of ContractPhaseProductAllOfPricing from a dict
contract_phase_product_all_of_pricing_from_dict = ContractPhaseProductAllOfPricing.from_dict(contract_phase_product_all_of_pricing_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


