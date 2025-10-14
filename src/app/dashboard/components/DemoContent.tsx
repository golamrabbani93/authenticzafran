import DailySalesChart from './DailySalesChart';
import {useGetAllOrdersQuery} from '@/redux/features/order/orderApi';
import DashboardLoader from '@/components/Loader/DashboardLoader/DashboardLoader';
import SelectedData from './SelectedData';

function DemoContent() {
	const {data: ordersData, isLoading} = useGetAllOrdersQuery('', {
		refetchOnMountOrArgChange: true,
		pollingInterval: 60000, // 60 seconds
	});
	if (isLoading) {
		return <DashboardLoader />;
	}
	return (
		<div className="body-root-inner">
			<div className="transection">
				<div className="title-right-actioin-btn-wrapper-product-list">
					<h3 className="title">Zafran Admin Dashboard</h3>
				</div>
			</div>

			<SelectedData ordersData={ordersData} />
			<div className="row mt--10 g-5">
				<DailySalesChart ordersData={ordersData} />
			</div>
		</div>
	);
}

export default DemoContent;
