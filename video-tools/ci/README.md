# GitHub Actions render

`video-render.yml` renders the composition and props in `video-tools/render-job.json` with the installed Opus/Remotion sources. Changes to the job on the session branch automatically produce a draft artifact. Browser and npm caches reduce repeat setup time; obsolete runs cancel automatically.

Draft: longest edge 240 pixels, CRF 40, ultrafast, JPEG 35. Timeline/frame rate/audio are preserved. Final: native resolution, CRF 18, medium; manual dispatch requires `quality=final` and `approval=USER_APPROVED`, which the agent must NEVER supply without the user's approval of that exact edit.

`video-tools-check.yml` installs CPU Whisper, downloads/caches its tiny model, tests transcription, and checks FFmpeg, yt-dlp and HyperFrames. Runtime installs on ephemeral runners are recreated on subsequent runs; caches are not persistent servers.

Public repository: source and workflow logs are public; do not commit private footage or secrets. Artifacts expire after 7 days. Standard hosted runners have no GPU. Specialized GPU models, third-party API credentials and proprietary media libraries are not magically supplied by Actions. They remain feature-specific requirements, not installed capabilities.

A push-trigger can run new workflows on this branch. Manual dispatch may require merging workflow definitions to the default branch first. No automatic merge, paid runner provisioning or default branch change is performed.
