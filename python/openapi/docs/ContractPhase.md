# ContractPhase


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | The id of the phase. Null for the initial phase, which starts with the contract. | 
**name** | **str** | The name of the phase. Null for the initial phase and for phases without a name. | 
**label** | [**PhaseType**](PhaseType.md) |  | 
**start_date** | **datetime** | The date the terms of the phase take effect | 
**end_date** | **datetime** | The last moment the terms of the phase apply: right before the next phase starts, or the end date of the contract for the last phase | [optional] 
**is_current** | **bool** | Whether the phase is the one in effect now | 
**products** | [**List[ContractPhaseProduct]**](ContractPhaseProduct.md) | The products of the contract as they stand in this phase | 
**product_groups** | [**List[ContractPhaseProductGroup]**](ContractPhaseProductGroup.md) | The product groups of the contract as they stand in this phase | 

## Example

```python
from openapi.models.contract_phase import ContractPhase

# TODO update the JSON string below
json = "{}"
# create an instance of ContractPhase from a JSON string
contract_phase_instance = ContractPhase.from_json(json)
# print the JSON string representation of the object
print(ContractPhase.to_json())

# convert the object into a dict
contract_phase_dict = contract_phase_instance.to_dict()
# create an instance of ContractPhase from a dict
contract_phase_from_dict = ContractPhase.from_dict(contract_phase_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


