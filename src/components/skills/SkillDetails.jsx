import DetailFlipModal from "../DetailFlipModal";

export default function SkillDetails({ tool, opener, onClose }) {
  return (
    <DetailFlipModal open item={tool} opener={opener} onClose={onClose}>
      <div className="skill-details" tabIndex={0} role="region" aria-labelledby="detail-modal-title">
        <tool.icon color={tool.brandColor} aria-hidden="true" />
        <p className="skill-details__category">{tool.category}</p>
        <h2 id="detail-modal-title">{tool.name}</h2>
        <p>{tool.description}</p>
        <h3>Learning Topics</h3>
        <ul>
          {tool.learningTopics.map((topic) => <li key={topic}>{topic}</li>)}
        </ul>
      </div>
    </DetailFlipModal>
  );
}
