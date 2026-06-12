import type { INodeProperties } from 'n8n-workflow';

export const metadataDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Metadata"
					]
				}
			},
			"options": [
				{
					"name": "Get Status",
					"value": "Get Status",
					"action": "Get the status of the API",
					"description": "Get the status of the API",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/status"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /status",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Metadata"
					],
					"operation": [
						"Get Status"
					]
				}
			}
		},
];
