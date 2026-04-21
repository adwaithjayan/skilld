import { createFileRoute, Link } from "@tanstack/react-router";
import { Terminal } from "lucide-react";
import SkillCard from "#/components/SkillCard";
import { dummySkills } from "#/lib/dummy-skills";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
	return (
		<div id="home">
			<section className="hero">
				<div className="copy">
					<h1>
						The Registry for <br />{" "}
						<span className="text-gradient">Agentic Intelligence</span>
					</h1>
					<p>
						A high-performance registry for managing and discovering agentic
						intelligence solutions. Discover, share, and collaborate on the
						latest advancements in agentic intelligence.
					</p>{" "}
				</div>
				<div className="actions">
					<Link to="/skills" className="btn-primary">
						<Terminal size={18} />
						<span>Browse Registry</span>
					</Link>

					<Link to="/skills" className="btn-secondary">
						<span>Publish Skill</span>
					</Link>
				</div>
			</section>
			<section className="latest">
				<div className="space-y-2">
					<h2>
						Recently Created <span className="text-gradient">Skills</span>
					</h2>
					<p> Latest skills loaded from database in acending creation order/</p>
				</div>
				<div>
					{dummySkills.length > 0 ? (
						<>
							{" "}
							{dummySkills.map((skill) => (
								<SkillCard key={skill.id} {...skill} />
							))}
						</>
					) : (
						<p>No skills have been created yet.</p>
					)}
				</div>
			</section>
		</div>
	);
}
