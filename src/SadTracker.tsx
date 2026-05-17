import { type FC, memo } from 'react';
import { useSelector } from 'react-redux';
import { sadMomentsSelector } from './selectors';

type SadTrackerProps = {};
const SadTracker: FC<SadTrackerProps> = ()=>{
    const sadMoments = useSelector(sadMomentsSelector);
    return (<div className='bg-blue-700 px-8 py-4'>
        {sadMoments.map((m) =>
                <div key={m.when.toISOString()}>
                    <>
                        Sadness Intensity: {m.intensity}, when: {m.when.toISOString()}
                    </>
                </div>
            )}
    </div>)
}

export default memo(SadTracker);