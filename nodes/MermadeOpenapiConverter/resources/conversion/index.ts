import type { INodeProperties } from 'n8n-workflow';

export const conversionDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Conversion"
					]
				}
			},
			"options": [
				{
					"name": "Convert URL",
					"value": "Convert URL",
					"action": "Convert a Swagger 2.0 definition to OpenAPI 3.0.x from a URL",
					"description": "Convert a Swagger 2.0 definition to OpenAPI 3.0.x from a URL",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/convert"
						}
					}
				},
				{
					"name": "Convert",
					"value": "Convert",
					"action": "Convert a Swagger 2.0 definition passed in the body to OpenAPI 3.0.x ",
					"description": "Convert a Swagger 2.0 definition passed in the body to OpenAPI 3.0.x ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/convert"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /convert",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Conversion"
					],
					"operation": [
						"Convert URL"
					]
				}
			}
		},
		{
			"displayName": "URL",
			"name": "url",
			"required": true,
			"description": "The URL to retrieve the OpenAPI 2.0 definition from",
			"default": "https://raw.githubusercontent.com/Mermade/openapi-webconverter/master/contract/swagger.json",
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
						"Conversion"
					],
					"operation": [
						"Convert URL"
					]
				}
			}
		},
		{
			"displayName": "POST /convert",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Conversion"
					],
					"operation": [
						"Convert"
					]
				}
			}
		},
		{
			"displayName": "POST /convert<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Conversion"
					],
					"operation": [
						"Convert"
					]
				}
			}
		},
];
