import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureMediaservicesStreamingservice implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Mediaservices Streamingservice',
                name: 'N8nDevAzureMediaservicesStreamingservice',
                icon: { light: 'file:./azure-mediaservices-streamingservice.png', dark: 'file:./azure-mediaservices-streamingservice.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure Media Services streaming resource management client',
                defaults: { name: 'Azure Mediaservices Streamingservice' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureMediaservicesStreamingserviceApi',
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
			"options": [],
			"default": ""
		},
		
                ],
        };
}
