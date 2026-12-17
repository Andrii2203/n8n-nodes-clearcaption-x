import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { actorFields } from './ActorFields';

// X (Twitter) tweets, people and trends without the X API (runs on Apify, $0.20 per 1,000 rows).
// The synchronous Apify endpoint waits up to 5 minutes: keep Max Tweets moderate (hundreds) per execution.
const ACTOR_URL = '/acts/clearcaption~x-tweet-scraper-complete/run-sync-get-dataset-items';
const list = '={{ $value.split(",").map(s => s.trim()).filter(Boolean) }}';
const req = { request: { method: 'POST' as const, url: ACTOR_URL, timeout: 300000 } };

export class ClearCaptionX implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'ClearCaption X',
		name: 'clearCaptionX',
		icon: { light: 'file:../../icons/clearcaption.svg', dark: 'file:../../icons/clearcaption.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{ $parameter["operation"] }}',
		description: 'Get X (Twitter) tweets, followers, profiles, Lists, Communities and trends, without the X API',
		defaults: { name: 'ClearCaption X' },
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		usableAsTool: true,
		credentials: [{ name: 'clearCaptionXApi', required: true }],
		requestDefaults: {
			baseURL: 'https://api.apify.com/v2',
			headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
		},
		properties: [
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				default: 'search',
				options: [
					{ name: 'Search Tweets', value: 'search', action: 'Search tweets', routing: req },
					{ name: 'Get Account Tweets', value: 'user', action: 'Get account tweets', routing: req },
					{ name: 'Get Replies', value: 'replies', action: 'Get replies of a tweet', routing: req },
					{ name: 'Get Other Data', value: 'other', action: 'Get lists communities quotes retweeters or trends', description: 'Choose the source in Additional Fields: Lists, Communities, quotes, retweeters, threads, trends, people search, links', routing: req },
				],
			},
			{
				displayName: 'Search Terms',
				name: 'searchTerms',
				type: 'string',
				default: '',
				required: true,
				placeholder: 'openai lang:en, #bitcoin min_faves:50',
				description: 'X search queries separated by commas; advanced operators allowed',
				displayOptions: { show: { operation: ['search'] } },
				routing: { send: { type: 'body', property: 'searchTerms', value: list } },
			},
			{
				displayName: 'Sort',
				name: 'queryType',
				type: 'options',
				default: 'Latest',
				options: [
					{ name: 'Latest', value: 'Latest' },
					{ name: 'Top', value: 'Top' },
				],
				displayOptions: { show: { operation: ['search'] } },
				routing: { send: { type: 'body', property: 'queryType' } },
			},
			{
				displayName: 'Accounts',
				name: 'twitterHandles',
				type: 'string',
				default: '',
				required: true,
				placeholder: 'nasa, spacex',
				description: 'Handles separated by commas (with or without @)',
				displayOptions: { show: { operation: ['user'] } },
				routing: { send: { type: 'body', property: 'twitterHandles', value: '={{ $value.split(",").map(s => s.trim().replace(/^@/, "")).filter(Boolean) }}' } },
			},
			{
				displayName: 'Tweet IDs',
				name: 'conversationIds',
				type: 'string',
				default: '',
				required: true,
				placeholder: '2124807991212032258',
				description: 'Tweet IDs separated by commas: direct replies and nested reply threads are returned',
				displayOptions: { show: { operation: ['replies'] } },
				routing: { send: { type: 'body', property: 'conversationIds', value: list } },
			},
			{
				displayName: 'Max Rows',
				name: 'maxItems',
				type: 'number',
				default: 100,
				description: 'Total limit. The node waits up to 5 minutes for the run; for thousands of tweets use the Apify node with an async run.',
				routing: { send: { type: 'body', property: 'maxItems' } },
			},
			{
				displayName: 'Since (YYYY-MM-DD)',
				name: 'since',
				type: 'string',
				default: '',
				routing: { send: { type: 'body', property: 'since', value: '={{ $value || undefined }}' } },
			},
			{
				displayName: 'Until (YYYY-MM-DD)',
				name: 'until',
				type: 'string',
				default: '',
				routing: { send: { type: 'body', property: 'until', value: '={{ $value || undefined }}' } },
			},
			{
				displayName: 'Additional Fields',
				name: 'additionalFields',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				options: actorFields,
			},
		],
	};
}
