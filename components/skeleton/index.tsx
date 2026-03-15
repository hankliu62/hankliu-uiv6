import Skeleton from 'antd/lib/skeleton';
import appendDefaultProps from '../_util/appendDefaultProps';
import Block from './Block';

export * from 'antd/lib/skeleton';
appendDefaultProps();

type HlSkeletonType = typeof Skeleton & {
  Block: typeof Block;
};

const HlSkeleton: HlSkeletonType = Object.assign(Skeleton, {
  Block,
});

export default HlSkeleton;
