import { Application } from '@api/application';
import logger from '@common/logger';







Application.createApplication().then(() => {
    logger.info('The api was started successfully!');
});
