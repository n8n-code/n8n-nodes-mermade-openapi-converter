import type { INodeProperties } from 'n8n-workflow';

export const validationDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Validation"
					]
				}
			},
			"options": [
				{
					"name": "Get Badge",
					"value": "Get Badge",
					"action": "Return a redirect to a badge svg file depending on a source definition's validity",
					"description": "Return a redirect to a badge svg file depending on a source definition's validity",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/badge"
						}
					}
				},
				{
					"name": "Validate URL",
					"value": "Validate URL",
					"action": "Validate an OpenAPI 3.0.x definition",
					"description": "Validate an OpenAPI 3.0.x definition",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/validate"
						}
					}
				},
				{
					"name": "Validate",
					"value": "Validate",
					"action": "Validate an OpenAPI 3.0.x definition supplied in the body of the request",
					"description": "Validate an OpenAPI 3.0.x definition supplied in the body of the request",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/validate"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /badge",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Validation"
					],
					"operation": [
						"Get Badge"
					]
				}
			}
		},
		{
			"displayName": "URL",
			"name": "url",
			"required": true,
			"description": "The URL to retrieve the OpenAPI 3.0.x definition from",
			"default": "https://raw.githubusercontent.com/Mermade/openapi-webconverter/master/contract/openapi.json",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "url",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Validation"
					],
					"operation": [
						"Get Badge"
					]
				}
			}
		},
		{
			"displayName": "GET /validate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Validation"
					],
					"operation": [
						"Validate URL"
					]
				}
			}
		},
		{
			"displayName": "URL",
			"name": "url",
			"required": true,
			"description": "The URL to retrieve the OpenAPI 3.0.x definition from",
			"default": "https://raw.githubusercontent.com/Mermade/openapi-webconverter/master/contract/openapi.json",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "url",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Validation"
					],
					"operation": [
						"Validate URL"
					]
				}
			}
		},
		{
			"displayName": "POST /validate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Validation"
					],
					"operation": [
						"Validate"
					]
				}
			}
		},
		{
			"displayName": "POST /validate<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Validation"
					],
					"operation": [
						"Validate"
					]
				}
			}
		},
];
