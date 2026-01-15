import React from 'react';
import './userDataView.scss';
import Grid from '@mui/material/Unstable_Grid2';
import { Typography } from '@mui/material';

type TUserDataView = {
    listData: Array<{ name: string; value: string }>;
};

const UserDataView: React.FC<TUserDataView> = ({ listData }) => {
    return (
        <Grid container columns={12} minWidth="372px" gap={2.5}>
            {listData.map(({ name, value }) => {
                return (
                    <React.Fragment key={value}>
                        <Grid xs={2}>
                            <Typography className="user-data__field-name" variant="h4">
                                {name}:
                            </Typography>
                        </Grid>
                        <Grid>
                            <Typography className="user-data__field-value" variant="body2">
                                {value}
                            </Typography>
                        </Grid>
                    </React.Fragment>
                );
            })}
        </Grid>
    );
};

export default UserDataView;
