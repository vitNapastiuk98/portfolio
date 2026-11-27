# Brochesia Remote Assistance — Stabilizing Collaboration on a Live Camera Feed

**Context:** Brochesia · Smart-glasses and remote-assistance products  
**My role:** Cross-stack implementation and technical leadership across web, video, Android and computer vision  
**Stack:** WebRTC/OpenVidu, Kurento, OpenCV, SIFT-based feature matching, Kotlin Android, web applications, backend APIs

## The engineering problem

Remote assistance is much more useful when an expert can point at something in the operator's environment. A screen-space annotation is simple to draw, but it stops being useful as soon as the camera moves. The real challenge is maintaining a meaningful relationship between a shape drawn by the remote expert and the physical region originally selected in the camera feed.

This lived inside a broader system for video calls to smart glasses, device operations and remote support. It combined realtime streaming, browser UI, Android and computer vision, where each component had different performance and reliability constraints.

## How I approached it

The core tracking problem started with an input shape or selected points. I built logic that could define a feature-search area, enlarge it when too little image information was available, extract SIFT feature points and match those features against subsequent frames. When enough reliable matches existed, the overlay could be reprojected into the new camera view. When the match quality fell below a useful threshold, the system should avoid confidently displaying an incorrect anchor.

I also worked with Kurento/OpenCV-based processing, remote video workflows and face obscuring. These features highlighted a practical theme: the important measure is not whether the algorithm works on a good frame, but whether its behavior remains useful under camera movement, blur, changing light and partial occlusion.

The broader product required coordination between remote participants, video sessions, web overlays and smart-glasses devices. From an engineering perspective, that is a cross-system latency and state-management problem, not merely a computer-vision algorithm.

## Tradeoffs and decisions

### Feature-based anchoring versus fixed screen coordinates

**Gain:** annotations can follow objects or regions as the camera moves rather than remaining frozen at a pixel position.

**Cost:** matching is computationally expensive and sensitive to the visual content of the scene. Textureless areas, motion blur and occlusion are difficult cases.

### Expanding the region of interest versus processing the full frame

When the original selection is too small to contain enough discriminative features, expanding the search area can improve matching.

**Tradeoff:** more robust feature selection versus added computation and a greater chance of including unrelated visual features.

### Match confidence versus always showing an overlay

A false anchor is worse than temporarily losing the annotation because it directs attention to the wrong object.

**Tradeoff:** visual continuity versus integrity. I favored gating the display on sufficient matching evidence and allowing the system to reacquire the target when it returns to view.

### Video-processing flexibility versus latency

Processing a live media stream allows privacy effects and visual assistance, but every processing stage adds runtime cost. Interactive assistance needs a balance between frame quality, processing load and delay.

**Tradeoff:** richer augmentation versus the responsiveness required for natural collaboration.

### Browser and Android capabilities versus one universal implementation

The web participant and the smart-glasses user have very different hardware, interaction and reliability needs.

**Tradeoff:** sharing contracts and session semantics versus accepting platform-specific implementations when camera, input or compute constraints demand them.

## Testing and quality

I think of realtime vision features as **confidence-based systems**. The UI must expose meaningful transitions between locked-on, lost and reacquired states rather than pretending detection is perfect. Useful testing includes small or low-texture targets, rapid motion, objects leaving and re-entering the frame, and changes in lighting.

Privacy is also part of the feature contract when face obscuring is applied. Visual processing has to fail predictably and cannot be assumed perfect simply because it appears correct in a short demonstration.

## Lesson

Practical computer vision is an interaction problem as much as an algorithm problem. The best technical solution is one whose uncertainty is visible and manageable to the user.

> **Portfolio angle:** I built realtime visual-assistance capabilities for Brochesia, combining WebRTC/Kurento streaming, smart-glasses integrations and OpenCV/SIFT-based anchoring to keep remote annotations tied to visual features across camera movement.

## Details to verify

- Exact matching and geometric transform algorithm, thresholds and recovery behavior in production.
- Which effects ran in Kurento versus browser or device contexts.
- Any device-specific benchmarks, CPU/latency figures and deployment constraints.
