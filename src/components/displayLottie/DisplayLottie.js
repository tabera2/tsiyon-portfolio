import React, {Component, Suspense} from "react";
import Lottie from "lottie-react";
import Loading from "../../containers/loading/Loading";

export default class DisplayLottie extends Component {
  render() {
    const animationData = this.props.animationData;
    const defaultOptions = {
      loop: true,
      autoplay: true,
      animationData: animationData
    };

    return (
      <Suspense fallback={<Loading />}>
        <Lottie
          animationData={defaultOptions.animationData}
          aria-hidden="true"
          autoplay={
            !window.matchMedia("(prefers-reduced-motion: reduce)").matches
          }
          loop={false}
        />
      </Suspense>
    );
  }
}
