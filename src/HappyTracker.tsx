import { type FC, memo } from 'react';
import { useSelector } from 'react-redux';
import { happyMomentsSelector } from './selectors';

type HappyTrackerProps = {};
const HappyTracker: FC<HappyTrackerProps> = () => {
    const happyMoments = useSelector(happyMomentsSelector);
    return (
        <div className='bg-orange-700 px-8 py-4'>
            {happyMoments.map((m) =>
                <div key={m.when.toISOString()}>
                    <>
                        Happiness Intensity: {m.intensity}, when: {m.when.toISOString()}
                    </>
                </div>
            )}
        </div>
    )
}

export default memo(HappyTracker);