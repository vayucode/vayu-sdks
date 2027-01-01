package VayuSDK

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"reflect"
	"testing"
	"time"

	"github.com/vayucode/vayu-sdks/go/openapi"
)

func TestPricingUnionsSelectDeclaredType(t *testing.T) {
	tests := []struct {
		name, body string
		want       interface{}
	}{
		{"ONE_TIME", `{"type":"ONE_TIME","price":35}`, &openapi.ProductGroupProductsInnerPricingOneOf{}},
		{"CONTRACT_TERMS", `{"type":"CONTRACT_TERMS","price":35}`, &openapi.ProductGroupProductsInnerPricingOneOf1{}},
		{"SUBSCRIPTION", `{"type":"SUBSCRIPTION","price":35,"subscriptionCadence":{"unit":"MONTH","value":1}}`, &openapi.ProductGroupProductsInnerPricingOneOf2{}},
		{"TIERED", `{"type":"TIERED","tiers":[{"fromInclusive":0,"rate":35}]}`, &openapi.ProductGroupProductsInnerPricingOneOf3{}},
		{"PER_UNIT", `{"type":"PER_UNIT","price":35,"usageReset":1,"baseAmount":null}`, &openapi.ProductGroupProductsInnerPricingOneOf4{}},
		{"FIXED_DEDUCTION", `{"type":"FIXED_DEDUCTION","amountToDeduct":35}`, &openapi.ProductGroupProductsInnerPricingOneOf5{}},
		{"PERCENTAGE_DEDUCTION", `{"type":"PERCENTAGE_DEDUCTION","percentageToDeduct":10}`, &openapi.ProductGroupProductsInnerPricingOneOf6{}},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			unions := []interface {
				json.Unmarshaler
				GetActualInstance() interface{}
			}{
				&openapi.ProductGroupProductsInnerPricing{}, &openapi.ContractPhaseProductAllOfPricing{},
			}
			for _, union := range unions {
				if err := json.Unmarshal([]byte(tt.body), union); err != nil {
					t.Fatalf("%T: %v", union, err)
				}
				if got := reflect.TypeOf(union.GetActualInstance()); got != reflect.TypeOf(tt.want) {
					t.Fatalf("%T selected %v, want %T", union, got, tt.want)
				}
				body, err := json.Marshal(union)
				if err != nil {
					t.Fatal(err)
				}
				if err := json.Unmarshal(body, union); err != nil {
					t.Fatalf("round-trip %T: %v", union, err)
				}
			}
		})
	}
}

func TestPricingUnionsRejectInvalidPricing(t *testing.T) {
	for _, body := range []string{
		`{"price":35}`, `{"type":null,"price":35}`, `{"type":123,"price":35}`,
		`{"type":"UNKNOWN","price":35}`, `{"type":"PER_UNIT"}`,
		`{"type":"PER_UNIT","price":"invalid"}`,
		`{"type":"SUBSCRIPTION","price":35}`,
	} {
		t.Run(body, func(t *testing.T) {
			for _, union := range []json.Unmarshaler{&openapi.ProductGroupProductsInnerPricing{}, &openapi.ContractPhaseProductAllOfPricing{}} {
				if err := json.Unmarshal([]byte(body), union); err == nil {
					t.Errorf("%T accepted invalid pricing", union)
				}
			}
		})
	}
	var oneTime openapi.ProductGroupProductsInnerPricingOneOf
	if err := json.Unmarshal([]byte(`{"type":"PER_UNIT","price":35}`), &oneTime); err == nil {
		t.Fatal("ONE_TIME branch accepted PER_UNIT discriminator")
	}
}

func TestPerUnitPricingPreservesAdditionalProperties(t *testing.T) {
	var pricing openapi.ProductGroupProductsInnerPricing
	if err := json.Unmarshal([]byte(`{"type":"PER_UNIT","price":35,"baseAmount":null,"futureField":"kept"}`), &pricing); err != nil {
		t.Fatal(err)
	}
	perUnit := pricing.ProductGroupProductsInnerPricingOneOf4
	if perUnit == nil || perUnit.AdditionalProperties["futureField"] != "kept" || !perUnit.BaseAmount.IsSet() || perUnit.BaseAmount.Get() != nil {
		t.Fatalf("lost nullable or additional properties: %+v", perUnit)
	}
}

func TestCreateContractDecodesSuccessfulPricingResponse(t *testing.T) {
	// Synthetic response exercises both pricing union locations; no credentials or real API calls.
	product := `{"displayName":"Example usage","scheduling":{"billingDay":1,"duration":{"unit":"MONTH","value":1}},"pricing":{"type":"PER_UNIT","price":35,"usageReset":1,"baseAmount":null}}`
	body := fmt.Sprintf(`{"contract":{"customerId":"111111111111111111111111","id":"222222222222222222222222","startDate":"2027-01-01T00:00:00Z","createdAt":"2027-01-01T00:00:00Z","updatedAt":"2027-01-01T00:00:00Z","products":[%s],"productGroups":[{"displayName":"Example group","products":[%s]}]}}`, product, product)
	calls := 0
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		calls++
		if r.Method != http.MethodPost || r.URL.Path != "/contracts" {
			t.Errorf("unexpected request: %s %s", r.Method, r.URL.Path)
		}
		w.Header().Set("Content-Type", "application/json")
		io.WriteString(w, body)
	}))
	defer server.Close()
	configuration := openapi.NewConfiguration()
	configuration.Servers = openapi.ServerConfigurations{{URL: server.URL}}
	api := openapi.NewAPIClient(configuration)
	request := *openapi.NewCreateContractRequest(time.Date(2027, 1, 1, 0, 0, 0, 0, time.UTC), "111111111111111111111111")
	response, httpResponse, err := api.ContractsAPI.CreateContract(context.Background()).CreateContractRequest(request).Execute()
	if err != nil {
		t.Fatalf("successful creation failed decoding: %v", err)
	}
	defer httpResponse.Body.Close()
	if httpResponse.StatusCode != http.StatusOK || calls != 1 {
		t.Fatalf("status=%d calls=%d", httpResponse.StatusCode, calls)
	}
	if response.Contract.Id != "222222222222222222222222" {
		t.Fatalf("unexpected contract: %+v", response.Contract)
	}
	if got := response.Contract.Products[0].Pricing.ProductGroupProductsInnerPricingOneOf4; got == nil || got.Price != 35 {
		t.Fatalf("unexpected contract pricing: %+v", got)
	}
	if got := response.Contract.ProductGroups[0].Products[0].Pricing.ProductGroupProductsInnerPricingOneOf4; got == nil || got.Price != 35 {
		t.Fatalf("unexpected grouped pricing: %+v", got)
	}
}

func TestRequiredInlineStringEnumValidation(t *testing.T) {
	for _, unit := range []string{"DAY", "WEEK", "MONTH", "YEAR"} {
		var cadence openapi.ProductGroupProductsInnerPricingOneOf2SubscriptionCadence
		if err := json.Unmarshal([]byte(fmt.Sprintf(`{"unit":%q,"value":1}`, unit)), &cadence); err != nil {
			t.Fatalf("valid cadence %s: %v", unit, err)
		}
	}
	for _, unit := range []string{`"UNKNOWN"`, `null`, `123`} {
		var cadence openapi.ProductGroupProductsInnerPricingOneOf2SubscriptionCadence
		if err := json.Unmarshal([]byte(fmt.Sprintf(`{"unit":%s,"value":1}`, unit)), &cadence); err == nil {
			t.Errorf("accepted invalid cadence unit %s", unit)
		}
	}
}
