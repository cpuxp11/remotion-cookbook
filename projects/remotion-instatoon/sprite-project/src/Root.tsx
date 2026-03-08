import { Composition } from "remotion";
import { SpriteWalk } from "./SpriteWalk";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* 🚶 스프라이트 걷기 애니메이션 */}
      <Composition
        id="SpriteWalk"
        component={SpriteWalk}
        durationInFrames={150}  // 5초 @ 30fps
        fps={30}
        width={1080}
        height={1080}
        defaultProps={{
          spriteName: "noonoji",
        }}
      />
    </>
  );
};
