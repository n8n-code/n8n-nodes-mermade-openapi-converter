import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { metadataDescription } from './resources/metadata';
import { conversionDescription } from './resources/conversion';
import { validationDescription } from './resources/validation';

export class MermadeOpenapiConverter implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Mermade Openapi Converter',
                name: 'N8nDevMermadeOpenapiConverter',
                icon: { light: 'file:./mermade-openapi-converter.png', dark: 'file:./mermade-openapi-converter.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Converts and validates Swagger 2.0 to OpenAPI 3.0.x definitions.',
                defaults: { name: 'Mermade Openapi Converter' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevMermadeOpenapiConverterApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Metadata",
					"value": "Metadata",
					"description": "Metadata functions"
				},
				{
					"name": "Conversion",
					"value": "Conversion",
					"description": "Conversion functions"
				},
				{
					"name": "Validation",
					"value": "Validation",
					"description": "Validation functions"
				}
			],
			"default": ""
		},
		...metadataDescription,
		...conversionDescription,
		...validationDescription
                ],
        };
}
