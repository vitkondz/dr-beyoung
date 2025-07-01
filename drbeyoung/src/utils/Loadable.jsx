import { Loader, Center } from '@mantine/core';
import { Suspense } from 'react';

export default function Loadable(Component) {
  return function WrappedComponent(props) {
    return (
      <Suspense
        fallback={
          <Center style={{ minHeight: 200 }}>
            <Loader />
          </Center>
        }
      >
        <Component {...props} />
      </Suspense>
    );
  };
}