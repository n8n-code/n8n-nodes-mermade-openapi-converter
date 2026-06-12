import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class MermadeOpenapiConverterApi implements ICredentialType {
        name = 'N8nDevMermadeOpenapiConverterApi';

        displayName = 'Mermade Openapi Converter API';

        icon: Icon = { light: 'file:../nodes/MermadeOpenapiConverter/mermade-openapi-converter.png', dark: 'file:../nodes/MermadeOpenapiConverter/mermade-openapi-converter.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://mermade.org.uk/api/v1',
                        required: true,
                        placeholder: 'https://mermade.org.uk/api/v1',
                        description: 'The base URL of your Mermade Openapi Converter API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
