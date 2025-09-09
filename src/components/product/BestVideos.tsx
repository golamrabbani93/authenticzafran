import videos from '@/data/videos.json';
import VideoCard from './VideoCard';

const BestVideos = () => {
	return (
		<div className="popular-video-col-7-area rts-section-gapBottom container">
			<div className="container cover-card-main-over-white mt--60">
				<div className="row">
					<div className="col-lg-12">
						<div className="cover-card-main-over-1">
							<div className="container">
								<div className="row">
									<div className="col-lg-12">
										<div className="title-area-between">
											<h2 className="title-left">Best Videos For You</h2>
										</div>
									</div>
								</div>
								<div className="row plr--30 plr_sm--5">
									<div className="col-lg-12">
										<div>
											<div className="row g-4">
												{videos?.map((video, index) => (
													<div
														className="col-xxl-2 col-xl-3 col-lg-4 col-md-4 col-sm-6 col-12"
														key={index}
													>
														<div className="single-video-card-one">
															<VideoCard video={video} />
														</div>
													</div>
												))}
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default BestVideos;
