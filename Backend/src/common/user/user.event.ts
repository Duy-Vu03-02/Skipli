import eventbus from '@common/eventbus';
import logger from '@common/logger';

function timeout(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

export class UserEvent {
    public static register(): void {
        
    }


}
