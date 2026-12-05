import type { Handle, HandleServerError } from '@sveltejs/kit/hooks';
import { dev } from '$app/env';
import { logger } from '#lib/server/logger.js';

export const handle: Handle = async ({ event, resolve }) => {
	// the vite dev server already logs every response
	if (dev) {
		return resolve(event);
	}

	const start = performance.now();
	const response = await resolve(event);

	const status = response.status;
	const details = {
		method: event.request.method,
		path: event.url.pathname,
		status,
		duration: Math.round(performance.now() - start)
	};

	if (status >= 500) {
		logger.error(details, 'request errored');
	} else if (status >= 400) {
		logger.warn(details, 'bad request');
	} else {
		logger.debug(details, 'request completed');
	}

	return response;
};

export const handleError: HandleServerError = ({ kind, error, event }) => {
	const details = { method: event.request.method, path: event.url.pathname };

	if (kind == 'unknown') {
		// pino only serializes errors under the err key
		logger.error({ ...details, err: error }, 'unhandled server error');
	} else if (kind == 'validation') {
		logger.debug({ ...details, err: error }, 'validation error');
	}
};
