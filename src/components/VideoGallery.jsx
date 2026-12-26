// Renders the video project preview, or an honest placeholder until media is supplied.
export default function VideoGallery({ project, index }) {
  return (
    <div className={'art art' + (index % 4)}>
      {project.video ? (
        <video controls playsInline preload="metadata" poster={project.image || undefined}
          aria-label={project.name} src={project.video} />
      ) : project.image ? (
        <img src={project.image} alt={project.name} loading="lazy" />
      ) : (
        <><span aria-hidden="true">{project.symbol}</span><small>VIDEO SAMPLE TO BE ADDED</small></>
      )}
    </div>
  );
}
